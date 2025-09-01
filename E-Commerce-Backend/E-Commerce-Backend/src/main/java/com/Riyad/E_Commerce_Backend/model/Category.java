package com.Riyad.E_Commerce_Backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "categories")
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @NotNull
    @Size(max = 50)
    @Column(unique = true)
    private String name;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "parent_category_id")
    private Category parentCategory;

    private int lavel = 1;

    // Constructors
    public Category() {
    }

    public Category(String name, Category parentCategory, int lavel) {
        this.name = name;
        this.parentCategory = parentCategory;
        this.lavel = lavel;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Category getParentCategory() {
        return parentCategory;
    }

    public void setParentCategory(Category parentCategory) {
        this.parentCategory = parentCategory;
    }

    public int getLavel() {
        return lavel;
    }

    public void setLavel(int level) {
        this.lavel = level;
    }

//    // Helper methods
//    public boolean isRootCategory() {
//        return parentCategory == null;
//    }
}