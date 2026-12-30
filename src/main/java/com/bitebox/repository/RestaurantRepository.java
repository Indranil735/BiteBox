package com.bitebox.repository;

import com.bitebox.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {

    List<Restaurant> findByActiveTrueOrderByRatingDesc();

    @Query("SELECT DISTINCT r.city FROM Restaurant r WHERE r.active = true ORDER BY r.city ASC")
    List<String> findDistinctActiveCities();
}
