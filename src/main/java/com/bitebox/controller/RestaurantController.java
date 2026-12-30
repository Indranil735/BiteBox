package com.bitebox.controller;

import com.bitebox.entity.MenuItem;
import com.bitebox.entity.Restaurant;
import com.bitebox.repository.MenuItemRepository;
import com.bitebox.repository.RestaurantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepository menuItemRepository;

    public RestaurantController(RestaurantRepository restaurantRepository, MenuItemRepository menuItemRepository) {
        this.restaurantRepository = restaurantRepository;
        this.menuItemRepository = menuItemRepository;
    }

    @GetMapping
    public Map<String, Object> listRestaurants(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String cuisine,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Boolean pureVeg,
            @RequestParam(required = false, defaultValue = "relevance") String sortBy,
            @RequestParam(required = false, defaultValue = "0") int page,
            @RequestParam(required = false, defaultValue = "24") int size) {

        List<Restaurant> filtered = restaurantRepository.findByActiveTrueOrderByRatingDesc().stream()
                .filter(r -> city == null || city.isBlank() || city.equalsIgnoreCase("All India")
                        || r.getCity().equalsIgnoreCase(city.trim()))
                .filter(r -> cuisine == null || cuisine.isBlank() || cuisine.equalsIgnoreCase("All")
                        || r.getCuisineType().toLowerCase(Locale.ROOT).contains(cuisine.trim().toLowerCase(Locale.ROOT)))
                .filter(r -> search == null || search.isBlank()
                        || r.getName().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT))
                        || r.getCuisineType().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT))
                        || (r.getArea() != null && r.getArea().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT)))
                        || r.getCity().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT)))
                .filter(r -> pureVeg == null || !pureVeg || r.isPureVeg())
                .collect(Collectors.toList());

        Comparator<Restaurant> comparator = switch (sortBy) {
            case "deliveryTime" -> Comparator.comparing(Restaurant::getDeliveryTime);
            case "costLow" -> Comparator.comparing(Restaurant::getCostForTwo);
            case "costHigh" -> Comparator.comparing(Restaurant::getCostForTwo).reversed();
            case "rating" -> Comparator.comparing(Restaurant::getRating).reversed();
            default -> Comparator.comparing(Restaurant::isFeatured).reversed().thenComparing(Restaurant::getRating).reversed();
        };
        filtered.sort(comparator);

        int total = filtered.size();
        int from = Math.min(page * size, total);
        int to = Math.min(from + size, total);

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("content", filtered.subList(from, to));
        response.put("totalElements", total);
        response.put("page", page);
        response.put("size", size);
        response.put("hasMore", to < total);
        return response;
    }

    @GetMapping("/cities")
    public List<String> listCities() {
        return restaurantRepository.findDistinctActiveCities();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Restaurant> getRestaurant(@PathVariable Long id) {
        return restaurantRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/menu")
    public List<MenuItem> getRestaurantMenu(
            @PathVariable Long id,
            @RequestParam(required = false) Boolean vegOnly) {

        List<MenuItem> items = menuItemRepository.findByRestaurantIdAndAvailableTrueOrderByBestsellerDescIdAsc(id);
        if (Boolean.TRUE.equals(vegOnly)) {
            return items.stream().filter(MenuItem::isVeg).collect(Collectors.toList());
        }
        return items;
    }
}
