package com.bitebox.controller;

import com.bitebox.entity.MenuItem;
import com.bitebox.entity.Restaurant;
import com.bitebox.repository.MenuItemRepository;
import com.bitebox.repository.RestaurantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Locale;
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
    public List<Restaurant> listRestaurants(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String cuisine,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Boolean pureVeg) {

        List<Restaurant> all = restaurantRepository.findByActiveTrueOrderByRatingDesc();

        return all.stream()
                .filter(r -> city == null || city.isBlank() || city.equalsIgnoreCase("All India")
                        || r.getCity().equalsIgnoreCase(city.trim()))
                .filter(r -> cuisine == null || cuisine.isBlank() || cuisine.equalsIgnoreCase("All")
                        || r.getCuisineType().toLowerCase(Locale.ROOT).contains(cuisine.trim().toLowerCase(Locale.ROOT)))
                .filter(r -> search == null || search.isBlank()
                        || r.getName().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT))
                        || r.getCuisineType().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT))
                        || r.getCity().toLowerCase(Locale.ROOT).contains(search.trim().toLowerCase(Locale.ROOT)))
                .filter(r -> pureVeg == null || !pureVeg || r.isPureVeg())
                .collect(Collectors.toList());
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
