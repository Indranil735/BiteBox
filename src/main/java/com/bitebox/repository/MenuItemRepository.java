package com.bitebox.repository;

import com.bitebox.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByRestaurantIdAndAvailableTrueOrderByBestsellerDescIdAsc(Long restaurantId);
}
