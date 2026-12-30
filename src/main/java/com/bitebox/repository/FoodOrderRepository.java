package com.bitebox.repository;

import com.bitebox.entity.FoodOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FoodOrderRepository extends JpaRepository<FoodOrder, Long> {
    List<FoodOrder> findByUserIdOrderByOrderDateDesc(Long userId);
    List<FoodOrder> findAllByOrderByOrderDateDesc();
}
