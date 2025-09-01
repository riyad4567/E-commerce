package com.Riyad.E_Commerce_Backend.service;

import com.Riyad.E_Commerce_Backend.exception.ProductException;
import com.Riyad.E_Commerce_Backend.model.Category;
import com.Riyad.E_Commerce_Backend.model.Product;
import com.Riyad.E_Commerce_Backend.repository.CategoryRepository;
import com.Riyad.E_Commerce_Backend.repository.ProductRepository;
import com.Riyad.E_Commerce_Backend.request.CreateProductRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProductServiceImplementation implements ProductService {
    private ProductRepository productRepository;
    private UserService userService;
    private CategoryRepository categoryRepository;

    public ProductServiceImplementation(ProductRepository productRepository,
                                        UserService userService,
                                        CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.userService = userService;
        this.categoryRepository = categoryRepository;
    }

    @Override
    public Product createProduct(CreateProductRequest req) {
        Category topLavel = categoryRepository.findByName(req.getTopLavelCategory());

        if (topLavel == null) {
            Category topLavelCategory = new Category();
            topLavelCategory.setName(req.getTopLavelCategory());
            topLavelCategory.setLavel(1);

            topLavel = categoryRepository.save(topLavelCategory);
        }

        Category secondLavel = categoryRepository.findByNameAndParent(req.getSecondLavelCategory(), topLavel.getName());
        if (secondLavel == null) {

            Category secondLevelCategory = new Category();
            secondLevelCategory.setName(req.getSecondLavelCategory());
            secondLevelCategory.setParentCategory(topLavel);
            secondLevelCategory.setLavel(2);

            secondLavel = categoryRepository.save(secondLevelCategory);
        }

        Category thirdLavel = categoryRepository.findByNameAndParent(req.getThirdLavelCategory(), secondLavel.getName());
        if (thirdLavel == null) {

            Category thirdLavelCategory = new Category();
            thirdLavelCategory.setName(req.getThirdLavelCategory());
            thirdLavelCategory.setParentCategory(secondLavel);
            thirdLavelCategory.setLavel(3);

            thirdLavel = categoryRepository.save(thirdLavelCategory);
        }

        Product product = new Product();
        product.setName(req.getTitle());
        product.setColor(req.getColor());
        product.setDescription(req.getDescription());
        product.setDiscountedPrice(req.getDiscountedPrice());
        product.setDiscountPercent(req.getDiscountPercent());
        product.setImageUrl(req.getImageUrl());
        product.setBrand(req.getBrand());
        product.setPrice(req.getPrice());
        product.setSizes(req.getSize());
        product.setQuantity(req.getQuantity());
        product.setCategory(thirdLavel);
        product.setCreatedAt(LocalDateTime.now());

        Product savedProduct = productRepository.save(product);

        return savedProduct;
    }

    @Override
    public String deleteProduct(Long productId) throws ProductException {
        Product product = findProductById(productId);
        product.getSizes().clear();
        productRepository.delete(product);
        return "Product deleted Successfully";
    }

    @Override
    public Product updateProduct(Long productId, Product product) throws ProductException {
        Product productTemp = findProductById(productId);
        if (product.getQuantity() != 0) {
            productTemp.setQuantity(product.getQuantity());
        }
        Product savedProduct = productRepository.save(productTemp);

        return savedProduct;

    }

    @Override
    public Product findProductById(long id) throws ProductException {
        Optional<Product> opt = productRepository.findById(id);

        if (opt.isPresent()) {
            return opt.get();
        }

        throw new ProductException("Product not found with id - " + id);
    }

    @Override
    public List<Product> getAllProducts() {
        return productRepository.findAll();  // Just use it!
    }

    @Override
    public List<Product> findProductByCategory(String category) {
        return List.of();
    }

    @Override
    public Page<Product> getAllFilterProduct(String category, List<String> colors, List<String> sizes, Integer minPrice, Integer maxPrice, Integer minDiscount, String sort, String stock, Integer pageNumber, Integer pageSize) {
        Pageable pageble = PageRequest.of(pageNumber, pageSize);

        List<Product> products = productRepository.filterProducts(category, minPrice, maxPrice, minDiscount, sort);

        if (!colors.isEmpty()) {
            products = products.stream().filter(p -> colors.stream().anyMatch(c -> c.equalsIgnoreCase(p.getColor())))
                    .collect(Collectors.toList());
        }

        if (stock != null) {
            if (stock.equals("in_stock")) {
                products = products.stream().filter(p -> p.getQuantity() > 0).collect(Collectors.toList());
            } else if (stock.equals("out_of_stock")) {
                products = products.stream().filter(p -> p.getQuantity() < 1).collect(Collectors.toList());
            }
        }

        int startIndex = (int) pageble.getOffset();
        int endIndex = Math.min(startIndex + pageble.getPageSize(), products.size());

        List<Product> pageContent = products.subList(startIndex, endIndex);

        Page<Product> filteredProducts = new PageImpl<>(pageContent, pageble, products.size());

        return filteredProducts;
    }
}
