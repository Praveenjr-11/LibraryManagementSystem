package com.examly.springapp.model;


import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;

@Entity
public class Book {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long bookId; 
  private String bookTitle; 
  private String authorName;
  private Long id;
  private String title;
  private String author;
  private String genre;
  private String isbn;
  private String publisher;
  private String yearPublished;

  public Book() {}

  public Book(String title, String author, String genre, String isbn, String publisher, String yearPublished) {
    this.title = title;
    this.author = author;
    this.genre = genre;
    this.isbn = isbn;
    this.publisher = publisher;
    this.yearPublished = yearPublished;
  }

  // Getters and setters
  public Long getBookId() { return bookId; }
  public String getBookTitle() { return bookTitle; }
  public void setBookTitle(String bookTitle) { this.bookTitle = bookTitle; }
  public String getAuthorName() { return authorName; }
  public void setAuthorName(String authorName) { this.authorName = authorName; }
  public Long getId() { return id; }
  public String getTitle() { return title; }
  public void setTitle(String title) { this.title = title; }
  public String getAuthor() { return author; }
  public void setAuthor(String author) { this.author = author; }
  public String getGenre() { return genre; }
  public void setGenre(String genre) { this.genre = genre; }
  public String getIsbn() { return isbn; }
  public void setIsbn(String isbn) { this.isbn = isbn; }
  public String getPublisher() { return publisher; }
  public void setPublisher(String publisher) { this.publisher = publisher; }
  public String getYearPublished() { return yearPublished; }
  public void setYearPublished(String yearPublished) { this.yearPublished = yearPublished; }
}

