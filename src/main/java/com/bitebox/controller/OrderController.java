package com.bitebox.controller;

import com.bitebox.entity.*;
import com.bitebox.repository.*;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private static final String SESSION_USER_ID = "BITEBOX_USER_ID";
    private static final List<String> STATUS_FLOW = List.of("CONFIRMED", "PREPARING", "OUT_FOR_DELIVERY", "DELIVERED");

    private final FoodOrderRepository orderRepository;
    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepository menuItemRepository;
    private final UserRepository userRepository;

    public OrderController(FoodOrderRepository orderRepository,
                           RestaurantRepository restaurantRepository,
                           MenuItemRepository menuItemRepository,
                           UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.restaurantRepository = restaurantRepository;
        this.menuItemRepository = menuItemRepository;
        this.userRepository = userRepository;
    }

    public static class OrderItemRequest {
        public Long menuItemId;
        public Integer quantity;
    }

    public static class CreateOrderRequest {
        public Long restaurantId;
        public String paymentMethod;
        public String deliveryAddress;
        public List<OrderItemRequest> items;
    }

    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody CreateOrderRequest req, HttpSession session) {
        Object idObj = session.getAttribute(SESSION_USER_ID);
        if (!(idObj instanceof Long userId)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Please login to place an order."));
        }

        if (req == null || req.restaurantId == null || req.items == null || req.items.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Restaurant and at least one menu item are required."));
        }

        Optional<User> userOpt = userRepository.findById(userId);
        Optional<Restaurant> restOpt = restaurantRepository.findById(req.restaurantId);
        if (userOpt.isEmpty() || restOpt.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid user or restaurant."));
        }

        FoodOrder order = new FoodOrder();
        order.setOrderNumber("BB-" + (10000 + new Random().nextInt(90000)));
        order.setUser(userOpt.get());
        order.setRestaurant(restOpt.get());
        order.setPaymentMethod(req.paymentMethod != null && !req.paymentMethod.isBlank() ? req.paymentMethod : "UPI");
        order.setDeliveryAddress(req.deliveryAddress != null && !req.deliveryAddress.isBlank()
                ? req.deliveryAddress : userOpt.get().getAddress() + ", " + userOpt.get().getCity());
        order.setStatus("CONFIRMED");

        BigDecimal subtotal = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemRequest itemReq : req.items) {
            if (itemReq.menuItemId == null || itemReq.quantity == null || itemReq.quantity <= 0) {
                continue;
            }
            Optional<MenuItem> menuOpt = menuItemRepository.findById(itemReq.menuItemId);
            if (menuOpt.isEmpty()) {
                continue;
            }
            MenuItem menu = menuOpt.get();
            BigDecimal qty = BigDecimal.valueOf(itemReq.quantity);
            BigDecimal lineTotal = menu.getPrice().multiply(qty).setScale(2, RoundingMode.HALF_UP);
            subtotal = subtotal.add(lineTotal);
            orderItems.add(new OrderItem(order, menu.getId(), menu.getItemName(), itemReq.quantity, menu.getPrice(), lineTotal));
        }

        if (orderItems.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "No valid menu items found."));
        }

        BigDecimal deliveryFee = subtotal.compareTo(new BigDecimal("499.00")) >= 0
                ? BigDecimal.ZERO : new BigDecimal("35.00");
        BigDecimal gstAmount = subtotal.multiply(new BigDecimal("0.05")).setScale(2, RoundingMode.HALF_UP);
        BigDecimal totalAmount = subtotal.add(deliveryFee).add(gstAmount).setScale(2, RoundingMode.HALF_UP);

        order.setSubtotal(subtotal);
        order.setDeliveryFee(deliveryFee);
        order.setGstAmount(gstAmount);
        order.setTotalAmount(totalAmount);
        order.setItems(orderItems);

        FoodOrder saved = orderRepository.save(order);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/my")
    public ResponseEntity<?> myOrders(HttpSession session) {
        Object idObj = session.getAttribute(SESSION_USER_ID);
        if (!(idObj instanceof Long userId)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Login required."));
        }
        return ResponseEntity.ok(orderRepository.findByUserIdOrderByOrderDateDesc(userId));
    }

    @PatchMapping("/{id}/advance")
    public ResponseEntity<?> advanceStatus(@PathVariable Long id) {
        Optional<FoodOrder> opt = orderRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        FoodOrder order = opt.get();
        int idx = STATUS_FLOW.indexOf(order.getStatus());
        if (idx >= 0 && idx < STATUS_FLOW.size() - 1) {
            order.setStatus(STATUS_FLOW.get(idx + 1));
            orderRepository.save(order);
        }
        return ResponseEntity.ok(order);
    }

    @GetMapping("/analytics")
    public Map<String, Object> getAnalytics() {
        List<FoodOrder> orders = orderRepository.findAllByOrderByOrderDateDesc();
        List<Restaurant> restaurants = restaurantRepository.findByActiveTrueOrderByRatingDesc();

        BigDecimal totalRevenue = orders.stream()
                .map(FoodOrder::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Map<String, Long> ordersByCity = new LinkedHashMap<>();
        Map<String, Long> ordersByStatus = new LinkedHashMap<>();
        for (String s : STATUS_FLOW) {
            ordersByStatus.put(s, 0L);
        }
        for (FoodOrder o : orders) {
            String city = o.getRestaurant().getCity();
            ordersByCity.put(city, ordersByCity.getOrDefault(city, 0L) + 1);
            ordersByStatus.put(o.getStatus(), ordersByStatus.getOrDefault(o.getStatus(), 0L) + 1);
        }

        Map<String, Long> restaurantsByCity = new LinkedHashMap<>();
        for (Restaurant r : restaurants) {
            restaurantsByCity.put(r.getCity(), restaurantsByCity.getOrDefault(r.getCity(), 0L) + 1);
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("totalOrders", orders.size());
        result.put("totalRestaurants", restaurants.size());
        result.put("totalRevenue", totalRevenue);
        result.put("ordersByCity", ordersByCity);
        result.put("ordersByStatus", ordersByStatus);
        result.put("restaurantsByCity", restaurantsByCity);
        return result;
    }
}
