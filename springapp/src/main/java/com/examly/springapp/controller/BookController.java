package com.examly.springapp.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.model.Book;
import com.examly.springapp.service.BookService;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:8081")
public class BookController {
  private final BookService service;

  public BookController(BookService service) {
    this.service = service;
  }

  @PostMapping("/addBook")
  public ResponseEntity<Book> addBook(@RequestBody Book book) {
    return ResponseEntity.ok(service.addBook(book));
  }

  @GetMapping("/getAllBooks")
  public ResponseEntity<List<Book>> getAllBooks() {
    return ResponseEntity.ok(service.getAllBooks());
  }
}

