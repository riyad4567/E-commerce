package com.Riyad.E_Commerce_Backend.service;

import com.Riyad.E_Commerce_Backend.exception.ProductException;
import com.Riyad.E_Commerce_Backend.model.Product;
import com.Riyad.E_Commerce_Backend.request.CreateProductRequest;
import org.springframework.data.domain.Page;

import java.util.List;

public interface ProductService {
    public Product createProduct(CreateProductRequest req);

    public String deleteProduct(Long productId) throws ProductException;

    public Product updateProduct(Long productId, Product product) throws ProductException;

    public Product findProductById(long id) throws ProductException;

    List<Product> findProductByCategory(String category);

    public List<Product> getAllProducts();

    Page<Product> getAllFilterProduct(String category, List<String> colors,
                                      List<String> sizes, Integer minPrice,
                                      Integer maxPrice, Integer minDiscount,
                                      String sort, String stock, Integer pageNumber,
                                      Integer pageSize);
}
