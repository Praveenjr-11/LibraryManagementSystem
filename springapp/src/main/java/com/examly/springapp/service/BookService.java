package com.examly.springapp.service;


import org.springframework.stereotype.Service;

import com.examly.springapp.model.Book;
import com.examly.springapp.repository.BookRepo;

import java.util.List;

@Service
public class BookService {
  private final BookRepo repo;

  public BookService(BookRepo repo) {
    this.repo = repo;
  }

  public Book addBook(Book book) {
    return repo.save(book);
  }

  public List<Book> getAllBooks() {
    return repo.findAll();
  }
}

