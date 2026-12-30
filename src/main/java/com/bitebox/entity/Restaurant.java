package com.bitebox.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "restaurants")
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 140)
    private String name;

    @Column(nullable = false, length = 180)
    private String cuisineType;

    @Column(nullable = false, length = 60)
    private String city;

    @Column(length = 80)
    private String area;

    @Column(nullable = false, length = 255)
    private String address;

    @Column(nullable = false)
    private Integer deliveryTime;

    @Column(nullable = false)
    private Integer costForTwo;

    @Column(nullable = false, precision = 3, scale = 1)
    private BigDecimal rating;

    private Integer reviewCount = 1200;
    private Double distanceKm = 2.4;

    private boolean pureVeg;
    private boolean featured;
    private boolean active = true;

    @Column(length = 500)
    private String imageUrl;

    @Column(length = 120)
    private String offerTag;

    public Restaurant() {}

    public Restaurant(String name, String cuisineType, String city, String area, String address,
                      Integer deliveryTime, Integer costForTwo, BigDecimal rating,
                      Integer reviewCount, Double distanceKm,
                      boolean pureVeg, boolean featured, String imageUrl, String offerTag) {
        this.name = name;
        this.cuisineType = cuisineType;
        this.city = city;
        this.area = area;
        this.address = address;
        this.deliveryTime = deliveryTime;
        this.costForTwo = costForTwo;
        this.rating = rating;
        this.reviewCount = reviewCount;
        this.distanceKm = distanceKm;
        this.pureVeg = pureVeg;
        this.featured = featured;
        this.imageUrl = imageUrl;
        this.offerTag = offerTag;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCuisineType() { return cuisineType; }
    public void setCuisineType(String cuisineType) { this.cuisineType = cuisineType; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getArea() { return area; }
    public void setArea(String area) { this.area = area; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public Integer getDeliveryTime() { return deliveryTime; }
    public void setDeliveryTime(Integer deliveryTime) { this.deliveryTime = deliveryTime; }
    public Integer getCostForTwo() { return costForTwo; }
    public void setCostForTwo(Integer costForTwo) { this.costForTwo = costForTwo; }
    public BigDecimal getRating() { return rating; }
    public void setRating(BigDecimal rating) { this.rating = rating; }
    public Integer getReviewCount() { return reviewCount; }
    public void setReviewCount(Integer reviewCount) { this.reviewCount = reviewCount; }
    public Double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(Double distanceKm) { this.distanceKm = distanceKm; }
    public boolean isPureVeg() { return pureVeg; }
    public void setPureVeg(boolean pureVeg) { this.pureVeg = pureVeg; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getOfferTag() { return offerTag; }
    public void setOfferTag(String offerTag) { this.offerTag = offerTag; }
}
