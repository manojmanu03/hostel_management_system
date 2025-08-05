import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const ManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState('books');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showIssueForm, setShowIssueForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  // Form states
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: 1,
    description: ''
  });

  const [issueForm, setIssueForm] = useState({
    bookId: '',
    studentId: '',
    dueDate: ''
  });

  // Sample data - replace with API calls
  useEffect(() => {
    // Sample books data
    setBooks([
      {
        _id: '1',
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        isbn: '978-0262033848',
        category: 'computer-science',
        totalCopies: 5,
        availableCopies: 3,
        description: 'Comprehensive guide to algorithms'
      },
      {
        _id: '2',
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '978-0132350884',
        category: 'computer-science',
        totalCopies: 3,
        availableCopies: 1,
        description: 'A handbook of agile software craftsmanship'
      },
      {
        _id: '3',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        isbn: '978-0743273565',
        category: 'literature',
        totalCopies: 4,
        availableCopies: 0,
        description: 'Classic American literature'
      }
    ]);

    // Sample issued books data
    setIssuedBooks([
      {
        _id: 'ib1',
        book: {
          _id: '1',
          title: 'Introduction to Algorithms',
          author: 'Thomas H. Cormen'
        },
        student: {
          _id: 's1',
          name: 'John Doe',
          email: 'john@example.com',
          rollNumber: 'CS2021001'
        },
        issueDate: '2024-01-15',
        dueDate: '2024-02-15',
        status: 'issued',
        isOverdue: false
      },
      {
        _id: 'ib2',
        book: {
          _id: '3',
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald'
        },
        student: {
          _id: 's2',
          name: 'Jane Smith',
          email: 'jane@example.com',
          rollNumber: 'EN2021002'
        },
        issueDate: '2024-01-01',
        dueDate: '2024-01-31',
        status: 'issued',
        isOverdue: true
      }
    ]);

    // Sample students data
    setStudents([
      { _id: 's1', name: 'John Doe', email: 'john@example.com', rollNumber: 'CS2021001' },
      { _id: 's2', name: 'Jane Smith', email: 'jane@example.com', rollNumber: 'EN2021002' },
      { _id: 's3', name: 'Mike Johnson', email: 'mike@example.com', rollNumber: 'ME2021003' }
    ]);
  }, []);

  // Categories for filtering
  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'fiction', label: 'Fiction' },
    { value: 'non-fiction', label: 'Non-Fiction' },
    { value: 'science', label: 'Science' },
    { value: 'technology', label: 'Technology' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'computer-science', label: 'Computer Science' },
    { value: 'history', label: 'History' },
    { value: 'philosophy', label: 'Philosophy' },
    { value: 'literature', label: 'Literature' },
    { value: 'reference', label: 'Reference' },
    { value: 'other', label: 'Other' }
  ];

  // Availability statuses for filtering
  const availabilityStatuses = [
    { value: 'all', label: 'All Books' },
    { value: 'available', label: 'Available' },
    { value: 'unavailable', label: 'Unavailable' }
  ];

  // Filter books based on search and filters
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.isbn.includes(searchTerm);
    const matchesCategory = categoryFilter === 'all' || book.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' ||
                         (statusFilter === 'available' && book.availableCopies > 0) ||
                         (statusFilter === 'unavailable' && book.availableCopies === 0);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Filter issued books
  const overdueBooks = issuedBooks.filter(issued => issued.isOverdue);

  // Handle form submissions
  const handleAddBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const newBook = {
        _id: Date.now().toString(),
        ...bookForm,
        availableCopies: bookForm.totalCopies
      };
      setBooks([...books, newBook]);
      setBookForm({ title: '', author: '', isbn: '', category: '', totalCopies: 1, description: '' });
      setShowAddForm(false);
      toast.success('Book added successfully!');
    } catch (error) {
      toast.error('Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  const handleEditBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      setBooks(books.map(book => 
        book._id === editingBook._id 
          ? { ...book, ...bookForm, availableCopies: book.availableCopies + (bookForm.totalCopies - book.totalCopies) }
          : book
      ));
      setEditingBook(null);
      setBookForm({ title: '', author: '', isbn: '', category: '', totalCopies: 1, description: '' });
      setShowAddForm(false);
      toast.success('Book updated successfully!');
    } catch (error) {
      toast.error('Failed to update book');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      setLoading(true);
      try {
        // TODO: Replace with actual API call
        setBooks(books.filter(book => book._id !== bookId));
        toast.success('Book deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete book');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleIssueBook = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const book = books.find(b => b._id === issueForm.bookId);
      const student = students.find(s => s._id === issueForm.studentId);
      
      if (book.availableCopies <= 0) {
        toast.error('No copies available for this book!');
        return;
      }
      
      const newIssuedBook = {
        _id: Date.now().toString(),
        book: { _id: book._id, title: book.title, author: book.author },
        student: { _id: student._id, name: student.name, email: student.email, rollNumber: student.rollNumber },
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: issueForm.dueDate,
        status: 'issued',
        isOverdue: false
      };
      
      setIssuedBooks([...issuedBooks, newIssuedBook]);
      setBooks(books.map(b => 
        b._id === issueForm.bookId 
          ? { ...b, availableCopies: b.availableCopies - 1 }
          : b
      ));
      
      setIssueForm({ bookId: '', studentId: '', dueDate: '' });
      setShowIssueForm(false);
      toast.success('Book issued successfully!');
    } catch (error) {
      toast.error('Failed to issue book');
    } finally {
      setLoading(false);
    }
  };

  const handleReturnBook = async (issuedBookId) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const issuedBook = issuedBooks.find(ib => ib._id === issuedBookId);
      
      setIssuedBooks(issuedBooks.filter(ib => ib._id !== issuedBookId));
      setBooks(books.map(b => 
        b._id === issuedBook.book._id 
          ? { ...b, availableCopies: b.availableCopies + 1 }
          : b
      ));
      
      toast.success('Book returned successfully!');
    } catch (error) {
      toast.error('Failed to return book');
    } finally {
      setLoading(false);
    }
  };

  const startEditBook = (book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      category: book.category,
      totalCopies: book.totalCopies,
      description: book.description
    });
    setShowAddForm(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Library Management</h1>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add New Book
          </button>
          <button
            onClick={() => setShowIssueForm(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Issue Book
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{books.length}</div>
          <div className="text-sm text-blue-800">Total Books</div>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {books.reduce((sum, book) => sum + book.availableCopies, 0)}
          </div>
          <div className="text-sm text-green-800">Available Copies</div>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600">{issuedBooks.length}</div>
          <div className="text-sm text-yellow-800">Issued Books</div>
        </div>
        <div className="bg-red-50 p-6 rounded-lg">
          <div className="text-2xl font-bold text-red-600">{overdueBooks.length}</div>
          <div className="text-sm text-red-800">Overdue Books</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'books', label: 'All Books', count: books.length },
            { id: 'issued', label: 'Issued Books', count: issuedBooks.length },
            { id: 'overdue', label: 'Overdue Books', count: overdueBooks.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </nav>
      </div>

      {/* Search and Filters */}
      {activeTab === 'books' && (
        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {availabilityStatuses.map(status => (
              <option key={status.value} value={status.value}>{status.label}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
              setStatusFilter('all');
            }}
            className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Content based on active tab */}
      {activeTab === 'books' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book Details</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Copies</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBooks.map(book => (
                  <tr key={book._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{book.title}</div>
                        <div className="text-sm text-gray-500">by {book.author}</div>
                        <div className="text-xs text-gray-400">ISBN: {book.isbn}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {categories.find(c => c.value === book.category)?.label || book.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {book.availableCopies}/{book.totalCopies}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        book.availableCopies > 0 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {book.availableCopies > 0 ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEditBook(book)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteBook(book._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Book Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 max-h-screen overflow-y-auto">
            <h3 className="text-lg font-medium mb-4">
              {editingBook ? 'Edit Book' : 'Add New Book'}
            </h3>
            <form onSubmit={editingBook ? handleEditBook : handleAddBook} className="space-y-4">
              <input
                type="text"
                placeholder="Book Title"
                required
                value={bookForm.title}
                onChange={(e) => setBookForm({...bookForm, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Author"
                required
                value={bookForm.author}
                onChange={(e) => setBookForm({...bookForm, author: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="ISBN"
                required
                value={bookForm.isbn}
                onChange={(e) => setBookForm({...bookForm, isbn: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                required
                value={bookForm.category}
                onChange={(e) => setBookForm({...bookForm, category: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Category</option>
                {categories.slice(1).map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Total Copies"
                required
                min="1"
                value={bookForm.totalCopies}
                onChange={(e) => setBookForm({...bookForm, totalCopies: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Description (optional)"
                value={bookForm.description}
                onChange={(e) => setBookForm({...bookForm, description: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
              />
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingBook(null);
                    setBookForm({ title: '', author: '', isbn: '', category: '', totalCopies: 1, description: '' });
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Saving...' : (editingBook ? 'Update Book' : 'Add Book')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Issue Book Modal */}
      {showIssueForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96">
            <h3 className="text-lg font-medium mb-4">Issue Book</h3>
            <form onSubmit={handleIssueBook} className="space-y-4">
              <select
                required
                value={issueForm.bookId}
                onChange={(e) => setIssueForm({...issueForm, bookId: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Book</option>
                {books.filter(b => b.availableCopies > 0).map(book => (
                  <option key={book._id} value={book._id}>
                    {book.title} - {book.author} ({book.availableCopies} available)
                  </option>
                ))}
              </select>
              <select
                required
                value={issueForm.studentId}
                onChange={(e) => setIssueForm({...issueForm, studentId: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Student</option>
                {students.map(student => (
                  <option key={student._id} value={student._id}>
                    {student.name} - {student.email}
                  </option>
                ))}
              </select>
              <input
                type="date"
                required
                value={issueForm.dueDate}
                onChange={(e) => setIssueForm({...issueForm, dueDate: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowIssueForm(false);
                    setIssueForm({ bookId: '', studentId: '', dueDate: '' });
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Issuing...' : 'Issue Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBooks;
