import React, { useState } from 'react';

function AddBook() {
  const [formData, setFormData] = useState({
    bookTitle: '',
    authorName: '',
    isbn: '',
    genre: '',
    publisher: '',
    yearPublished: '',
  });
  
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: false }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    const newErrors = {};
    if (!formData.bookTitle) newErrors.bookTitle = true;
    if (!formData.authorName) newErrors.authorName = true;
    if (!formData.isbn) newErrors.isbn = true;
    if (!formData.genre) newErrors.genre = true;
    if (!formData.publisher) newErrors.publisher = true;
    if (!formData.yearPublished) newErrors.yearPublished = true;
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      alert('Please fill in all fields');
      return;
    }
    
    await fetch('https://8080-efefaaffbdabbeeeaedbaffdcafabafadfdbafa.premiumproject.examly.io/addBook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    alert('Book added successfully!');
  };


  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Register a New Book</h2>
        <form onSubmit={handleSubmit}>
          <input name="bookTitle" placeholder="Book Title" onChange={handleChange} style={{borderColor: errors.bookTitle ? 'red' : ''}} />
          {errors.bookTitle && <div className="error">Book Title is required</div>}
          
          <input name="authorName" placeholder="Author Name" onChange={handleChange} style={{borderColor: errors.authorName ? 'red' : ''}} />
          {errors.authorName && <div className="error">Author Name is required</div>}
          
          <select name="genre" onChange={handleChange} defaultValue="" style={{borderColor: errors.genre ? 'red' : ''}}>
            <option value="" disabled>Select Genre</option>
            <option value="Fiction">Fiction</option>
            <option value="Programming">Programming</option>
            <option value="Science">Science</option>
            <option value="History">History</option>
          </select>
          {errors.genre && <div className="error">Genre is required</div>}
          
          <input name="isbn" placeholder="ISBN" onChange={handleChange} style={{borderColor: errors.isbn ? 'red' : ''}} />
          {errors.isbn && <div className="error">ISBN is required</div>}
          
          <input name="publisher" placeholder="Publisher" onChange={handleChange} style={{borderColor: errors.publisher ? 'red' : ''}} />
          {errors.publisher && <div className="error">Publisher is required</div>}
          
          <input name="yearPublished" placeholder="Year Published" onChange={handleChange} style={{borderColor: errors.yearPublished ? 'red' : ''}} />
          {errors.yearPublished && <div className="error">Year Published is required</div>}
          
          <button type="submit">Add Book</button>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
