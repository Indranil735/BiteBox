package com.bitebox.config;

import com.bitebox.entity.*;
import com.bitebox.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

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

        if (restaurantRepository.count() > 0) {
            return;
        }

        // 10 Authentic Indian Restaurants across major Indian cities
        Restaurant r1 = restaurantRepository.save(new Restaurant(
                "Meghana Foods", "Biryani, Andhra, North Indian", "Bengaluru",
                "Residency Road, Ashok Nagar, Bengaluru", 28, 650, new BigDecimal("4.7"),
                false, true,
                "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
                "20% OFF up to ₹120"
        ));

        Restaurant r2 = restaurantRepository.save(new Restaurant(
                "Vidyarthi Bhavan", "South Indian, Dosa, Filter Coffee", "Bengaluru",
                "Gandhi Bazaar Main Rd, Basavanagudi, Bengaluru", 22, 300, new BigDecimal("4.8"),
                true, true,
                "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=900&q=80",
                "FREE DELIVERY"
        ));

        Restaurant r3 = restaurantRepository.save(new Restaurant(
                "Paradise Biryani", "Hyderabadi Biryani, Kebabs, Mughlai", "Hyderabad",
                "SD Road, Secunderabad, Hyderabad", 30, 700, new BigDecimal("4.6"),
                false, true,
                "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
                "₹100 OFF above ₹499"
        ));

        Restaurant r4 = restaurantRepository.save(new Restaurant(
                "Karim's", "Mughlai, North Indian, Kebabs", "Delhi",
                "Gali Kababian, Jama Masjid, Old Delhi", 35, 800, new BigDecimal("4.7"),
                false, true,
                "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
                "FLAT 15% OFF"
        ));

        Restaurant r5 = restaurantRepository.save(new Restaurant(
                "Sardar Pav Bhaji", "Street Food, Pav Bhaji, Fast Food", "Mumbai",
                "Tardeo Road, Janata Nagar, Mumbai", 24, 400, new BigDecimal("4.5"),
                true, false,
                "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
                "25% OFF up to ₹100"
        ));

        Restaurant r6 = restaurantRepository.save(new Restaurant(
                "Saravana Bhavan", "South Indian, Thali, Tiffin", "Chennai",
                "Peters Road, Royapettah, Chennai", 25, 350, new BigDecimal("4.6"),
                true, true,
                "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
                "FREE FILTER COFFEE"
        ));

        Restaurant r7 = restaurantRepository.save(new Restaurant(
                "Peter Cat", "North Indian, Tandoor, Sizzlers", "Kolkata",
                "Park Street, Taltala, Kolkata", 32, 950, new BigDecimal("4.7"),
                false, true,
                "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
                "₹150 OFF above ₹799"
        ));

        Restaurant r8 = restaurantRepository.save(new Restaurant(
                "Vaishali", "South Indian, Street Food, Snacks", "Pune",
                "Fergusson College Rd, Shivajinagar, Pune", 23, 350, new BigDecimal("4.6"),
                true, false,
                "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
                "10% OFF"
        ));

        Restaurant r9 = restaurantRepository.save(new Restaurant(
                "Chokhi Dhani Kitchen", "Rajasthani Thali, North Indian, Desserts", "Jaipur",
                "Tonk Road, Sitapura, Jaipur", 34, 750, new BigDecimal("4.5"),
                true, false,
                "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
                "FREE GULAB JAMUN"
        ));

        Restaurant r10 = restaurantRepository.save(new Restaurant(
                "Bademiya", "Mughlai, Rolls, Kebabs", "Mumbai",
                "Tulloch Road, Colaba, Mumbai", 29, 650, new BigDecimal("4.4"),
                false, false,
                "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
                "20% OFF"
        ));

        // Seed authentic Indian menu items
        menuItemRepository.saveAll(List.of(
                // Meghana Foods
                new MenuItem(r1, "Meghana Special Chicken Biryani", "Boneless spiced chicken layered with fragrant basmati rice", "Biryani", new BigDecimal("340.00"), false, true, "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r1, "Paneer Biryani", "Char-grilled paneer cubes cooked with aromatic biryani spices", "Biryani", new BigDecimal("295.00"), true, true, "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r1, "Andhra Chilli Chicken", "Fiery Guntur chilli tossed boneless chicken starter", "Starters", new BigDecimal("285.00"), false, false, "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r1, "Gulab Jamun (2 Pcs)", "Warm khoya dumplings soaked in saffron cardamom syrup", "Desserts", new BigDecimal("95.00"), true, false, "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80"),

                // Vidyarthi Bhavan
                new MenuItem(r2, "Benne Masala Dosa", "Crisp golden dosa roasted in generous white butter with potato palya", "South Indian", new BigDecimal("110.00"), true, true, "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r2, "Rava Vada (2 Pcs)", "Crispy semolina lentil fritters served with coconut chutney", "South Indian", new BigDecimal("80.00"), true, false, "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r2, "Kesari Bath", "Traditional ghee-roasted semolina sweet with cashews", "Desserts", new BigDecimal("70.00"), true, false, "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r2, "Madras Filter Coffee", "Freshly brewed decoction with frothy hot milk", "Beverages", new BigDecimal("45.00"), true, true, "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80"),

                // Paradise Biryani
                new MenuItem(r3, "Hyderabadi Mutton Dum Biryani", "Slow-cooked kacchi dum biryani with saffron & caramelized onions", "Biryani", new BigDecimal("420.00"), false, true, "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r3, "Nizami Veg Dum Biryani", "Seasonal vegetables & paneer slow-cooked in dum pot", "Biryani", new BigDecimal("280.00"), true, false, "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r3, "Double Ka Meetha", "Classic Hyderabadi bread pudding with rabri & pistachios", "Desserts", new BigDecimal("130.00"), true, true, "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80"),

                // Karim's
                new MenuItem(r4, "Mutton Burra Kebab", "Charcoal-grilled lamb chops marinated in yogurt & royal spices", "Mughlai", new BigDecimal("460.00"), false, true, "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r4, "Old Delhi Butter Chicken", "Tandoori chicken simmered in velvety tomato makhani gravy", "North Indian", new BigDecimal("390.00"), false, true, "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r4, "Khamiri Roti (2 Pcs)", "Traditional soft leavened Mughlai flatbread", "Breads", new BigDecimal("70.00"), true, false, "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=500&q=80"),

                // Sardar Pav Bhaji
                new MenuItem(r5, "Amul Butter Pav Bhaji", "Spicy mashed vegetable bhaji topped with generous Amul butter & 2 pavs", "Street Food", new BigDecimal("190.00"), true, true, "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r5, "Cheese Tawa Pulao", "Mumbai-style spiced basmati pulao loaded with melted cheese", "Street Food", new BigDecimal("220.00"), true, false, "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r5, "Masala Chaas", "Chilled spiced buttermilk with roasted cumin & coriander", "Beverages", new BigDecimal("60.00"), true, false, "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=500&q=80"),

                // Saravana Bhavan
                new MenuItem(r6, "South Indian Mini Tiffin", "Idli, Pongal, Mini Masala Dosa, Vada, Kesari & Filter Coffee", "South Indian", new BigDecimal("210.00"), true, true, "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r6, "Ghee Pongal & Sambar", "Comforting rice & moong dal tempered with black pepper & cashews", "South Indian", new BigDecimal("135.00"), true, false, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80"),

                // Peter Cat
                new MenuItem(r7, "Chelo Kebab", "Signature saffron butter rice with seekh & chicken reshmi kebabs", "North Indian", new BigDecimal("495.00"), false, true, "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r7, "Paneer Tikka Masala", "Smoky tandoori paneer in rich spiced onion-tomato gravy", "North Indian", new BigDecimal("340.00"), true, false, "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80"),

                // Vaishali
                new MenuItem(r8, "SPDP (Sev Puri Dahi Puri)", "Pune's iconic sweet, tangy, spicy chaat topped with curd & sev", "Street Food", new BigDecimal("115.00"), true, true, "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r8, "Mysore Cheese Masala Dosa", "Crisp dosa layered with spicy Mysore chutney & grated cheese", "South Indian", new BigDecimal("155.00"), true, false, "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=500&q=80"),

                // Chokhi Dhani Kitchen
                new MenuItem(r9, "Royal Rajasthani Thali", "Dal Baati Churma, Gatte ki Sabzi, Ker Sangri, Bajra Roti & Chaas", "North Indian", new BigDecimal("395.00"), true, true, "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r9, "Mawa Kachori", "Crisp pastry stuffed with dry fruits & khoya dipped in sugar syrup", "Desserts", new BigDecimal("120.00"), true, false, "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=500&q=80"),

                // Bademiya
                new MenuItem(r10, "Chicken Bhuna Roll", "Flaky paratha stuffed with slow-roasted spiced chicken bhuna", "Mughlai", new BigDecimal("240.00"), false, true, "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80"),
                new MenuItem(r10, "Paneer Tikka Roll", "Char-grilled paneer tikka wrapped in roomali roti with mint chutney", "Mughlai", new BigDecimal("210.00"), true, false, "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=500&q=80")
        ));

        // Seed 2 initial orders so Order Tracking & Insights Visualizations are populated immediately
        FoodOrder o1 = new FoodOrder();
        o1.setOrderNumber("BB-48210");
        o1.setUser(demoUser);
        o1.setRestaurant(r1);
        o1.setSubtotal(new BigDecimal("635.00"));
        o1.setDeliveryFee(BigDecimal.ZERO);
        o1.setGstAmount(new BigDecimal("31.75"));
        o1.setTotalAmount(new BigDecimal("666.75"));
        o1.setStatus("OUT_FOR_DELIVERY");
        o1.setPaymentMethod("UPI");
        o1.setDeliveryAddress("100 Feet Road, Indiranagar, Bengaluru");
        o1.setItems(List.of(
                new OrderItem(o1, 1L, "Meghana Special Chicken Biryani", 1, new BigDecimal("340.00"), new BigDecimal("340.00")),
                new OrderItem(o1, 2L, "Paneer Biryani", 1, new BigDecimal("295.00"), new BigDecimal("295.00"))
        ));

        FoodOrder o2 = new FoodOrder();
        o2.setOrderNumber("BB-39104");
        o2.setUser(demoUser);
        o2.setRestaurant(r3);
        o2.setSubtotal(new BigDecimal("550.00"));
        o2.setDeliveryFee(BigDecimal.ZERO);
        o2.setGstAmount(new BigDecimal("27.50"));
        o2.setTotalAmount(new BigDecimal("577.50"));
        o2.setStatus("DELIVERED");
        o2.setPaymentMethod("CARD");
        o2.setDeliveryAddress("100 Feet Road, Indiranagar, Bengaluru");
        o2.setItems(List.of(
                new OrderItem(o2, 9L, "Hyderabadi Mutton Dum Biryani", 1, new BigDecimal("420.00"), new BigDecimal("420.00")),
                new OrderItem(o2, 11L, "Double Ka Meetha", 1, new BigDecimal("130.00"), new BigDecimal("130.00"))
        ));

        orderRepository.saveAll(List.of(o1, o2));
    }
}
