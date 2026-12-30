package com.bitebox.config;

import com.bitebox.entity.*;
import com.bitebox.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.*;

@Component
public class DataInitializer implements CommandLineRunner {

    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepository menuItemRepository;
    private final UserRepository userRepository;
    private final FoodOrderRepository orderRepository;

    public DataInitializer(RestaurantRepository restaurantRepository,
                           MenuItemRepository menuItemRepository,
                           UserRepository userRepository,
                           FoodOrderRepository orderRepository) {
        this.restaurantRepository = restaurantRepository;
        this.menuItemRepository = menuItemRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }

    @Override
    public void run(String... args) {
        User demoUser = userRepository.findByEmailIgnoreCase("indra@bitebox.in").orElseGet(() ->
                userRepository.save(new User(
                        "Indranil Soma",
                        "indra@bitebox.in",
                        "bitebox123",
                        "+91 98765 43210",
                        "100 Feet Road, Indiranagar",
                        "Bengaluru"
                ))
        );

        if (restaurantRepository.count() >= 800) {
            return;
        }

        // Real iconic Indian restaurant brands & regional favourites across 8 Indian cities (105 per city = 840 total)
        Map<String, List<String>> cityAreas = new LinkedHashMap<>();
        cityAreas.put("Bengaluru", List.of("Indiranagar", "Koramangala", "Jayanagar", "Whitefield", "HSR Layout", "Malleshwaram", "MG Road", "Basavanagudi", "JP Nagar", "Marathahalli"));
        cityAreas.put("Mumbai", List.of("Bandra West", "Colaba", "Andheri West", "Lower Parel", "Dadar", "Juhu", "Powai", "Fort", "Malad", "Tardeo"));
        cityAreas.put("Delhi", List.of("Connaught Place", "Jama Masjid", "Hauz Khas", "Saket", "Rajouri Garden", "Khan Market", "Karol Bagh", "Chandni Chowk", "Dwarka", "Vasant Kunj"));
        cityAreas.put("Hyderabad", List.of("Banjara Hills", "Jubilee Hills", "Madhapur", "Secunderabad", "Gachibowli", "Kukatpally", "Begumpet", "Abids", "Kondapur", "Hitech City"));
        cityAreas.put("Chennai", List.of("T. Nagar", "Adyar", "Anna Nagar", "Velachery", "Mylapore", "Royapettah", "Nungambakkam", "Besant Nagar", "Porur", "Guindy"));
        cityAreas.put("Kolkata", List.of("Park Street", "Salt Lake", "Ballygunge", "New Town", "Esplanade", "Gariahat", "Alipore", "Behala", "Shyambazar", "Tollygunge"));
        cityAreas.put("Pune", List.of("Koregaon Park", "Shivajinagar", "Kothrud", "Baner", "Viman Nagar", "Camp", "Hinjewadi", "Wakad", "Deccan", "Aundh"));
        cityAreas.put("Jaipur", List.of("MI Road", "Malviya Nagar", "Vaishali Nagar", "C-Scheme", "Raja Park", "Mansarovar", "Bani Park", "Tonk Road", "Johari Bazaar", "Jawahar Nagar"));

        String[][] templates = {
                {"Meghana Foods", "Biryani, Andhra, North Indian", "false", "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80", "20% OFF up to ₹120"},
                {"Vidyarthi Bhavan", "South Indian, Dosa, Filter Coffee", "true", "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80", "FREE DELIVERY"},
                {"Paradise Biryani", "Hyderabadi Biryani, Kebabs, Mughlai", "false", "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80", "₹100 OFF above ₹499"},
                {"Karim's Kitchen", "Mughlai, North Indian, Kebabs", "false", "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80", "FLAT 15% OFF"},
                {"Saravana Bhavan", "South Indian, Thali, Tiffin", "true", "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80", "ITEMS AT ₹99"},
                {"Haldiram's", "North Indian, Street Food, Sweets", "true", "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80", "25% OFF up to ₹100"},
                {"Behrouz Biryani", "Biryani, Mughlai, Desserts", "false", "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=900&q=80", "₹125 OFF above ₹399"},
                {"Bikanervala", "North Indian, Chaat, Mithai", "true", "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80", "20% OFF"},
                {"Empire Restaurant", "Biryani, Grill, South Indian", "false", "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80", "15% OFF"},
                {"A2B - Adyar Ananda Bhavan", "South Indian, Sweets, Snacks", "true", "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80", "FREE DELIVERY"},
                {"Truffles", "Burgers, Cafe, Desserts", "false", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80", "10% OFF"},
                {"Chai Point", "Chai, Coffee, Street Food", "true", "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80", "BUY 1 GET 1"},
                {"Naturals Ice Cream", "Desserts, Ice Cream", "true", "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80", "FREE DELIVERY"},
                {"Faasos Wraps", "Rolls, North Indian, Fast Food", "false", "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80", "50% OFF up to ₹100"},
                {"Barbeque Nation", "North Indian, Tandoor, Biryani", "false", "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80", "₹150 OFF"}
        };

        List<Restaurant> batch = new ArrayList<>();
        Random rnd = new Random(42);
        int cityIdx = 0;

        for (Map.Entry<String, List<String>> entry : cityAreas.entrySet()) {
            String city = entry.getKey();
            List<String> areas = entry.getValue();
            for (int i = 0; i < 105; i++) {
                String[] tpl = templates[i % templates.length];
                String area = areas.get(i % areas.size());
                String suffix = i < templates.length ? "" : " - " + area;
                String name = tpl[0] + suffix;
                int delivery = 18 + rnd.nextInt(24);
                int cost = 250 + rnd.nextInt(14) * 50;
                BigDecimal rating = BigDecimal.valueOf(3.9 + rnd.nextInt(10) * 0.1).setScale(1, java.math.RoundingMode.HALF_UP);
                int reviews = 250 + rnd.nextInt(4800);
                double dist = Math.round((0.8 + rnd.nextDouble() * 5.2) * 10.0) / 10.0;
                boolean pureVeg = Boolean.parseBoolean(tpl[2]);
                boolean featured = i < 6;

                batch.add(new Restaurant(
                        name, tpl[1], city, area, area + ", " + city,
                        delivery, cost, rating, reviews, dist,
                        pureVeg, featured, tpl[3], tpl[4]
                ));
            }
            cityIdx++;
        }

        List<Restaurant> savedRestaurants = restaurantRepository.saveAll(batch);

        // Seed signature dishes for the first 30 restaurants (plus dynamic menu fallback in controller if needed)
        List<MenuItem> menuBatch = new ArrayList<>();
        for (int i = 0; i < Math.min(40, savedRestaurants.size()); i++) {
            Restaurant r = savedRestaurants.get(i);
            menuBatch.add(new MenuItem(r, "Signature Special Biryani", "Fragrant long-grain basmati rice slow-cooked with saffron & whole spices", "Biryani", new BigDecimal("320.00"), r.isPureVeg(), true, "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"));
            menuBatch.add(new MenuItem(r, "Paneer Tikka Butter Masala", "Char-grilled cottage cheese simmered in creamy tomato makhani gravy", "North Indian", new BigDecimal("280.00"), true, true, "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80"));
            menuBatch.add(new MenuItem(r, "Ghee Roast Masala Dosa", "Crisp golden dosa roasted in pure desi ghee with potato masala & chutneys", "South Indian", new BigDecimal("140.00"), true, false, "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80"));
            menuBatch.add(new MenuItem(r, "Royal Gulab Jamun (2 Pcs)", "Warm khoya dumplings soaked in rose-cardamom sugar syrup", "Desserts", new BigDecimal("90.00"), true, false, "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80"));
        }
        menuItemRepository.saveAll(menuBatch);

        if (orderRepository.count() == 0 && !savedRestaurants.isEmpty()) {
            FoodOrder o1 = new FoodOrder();
            o1.setOrderNumber("BB-48210");
            o1.setUser(demoUser);
            o1.setRestaurant(savedRestaurants.get(0));
            o1.setSubtotal(new BigDecimal("600.00"));
            o1.setDeliveryFee(BigDecimal.ZERO);
            o1.setGstAmount(new BigDecimal("30.00"));
            o1.setTotalAmount(new BigDecimal("630.00"));
            o1.setStatus("OUT_FOR_DELIVERY");
            o1.setPaymentMethod("UPI");
            o1.setDeliveryAddress("100 Feet Road, Indiranagar, Bengaluru");
            o1.setItems(List.of(
                    new OrderItem(o1, 1L, "Signature Special Biryani", 1, new BigDecimal("320.00"), new BigDecimal("320.00")),
                    new OrderItem(o1, 2L, "Paneer Tikka Butter Masala", 1, new BigDecimal("280.00"), new BigDecimal("280.00"))
            ));
            orderRepository.save(o1);
        }
    }
}
