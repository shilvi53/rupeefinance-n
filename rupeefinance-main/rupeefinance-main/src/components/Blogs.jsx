import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function FinanceBlog() {
  const blogPosts = [
    {
      id: 1,
      title: '5 Tips for Budgeting Your Finances',
      imageUrl: '/blog.jpg',
      excerpt: 'Learn practical strategies to effectively manage your budget and achieve financial stability.',
      link: '/blog/budgeting',
    },
    {
      id: 2,
      title: 'Understanding Investment Options',
      imageUrl: '/blog.jpg',
      excerpt: 'Explore different investment options and make informed decisions for your financial future.',
      link: '/blog/investments',
    },
    {
      id: 3,
      title: 'The Importance of Credit Score',
      imageUrl: '/blog.jpg',
      excerpt: 'Discover why your credit score matters and how to improve it.',
      link: '/blog/credit-score',
    },
    {
      id: 4,
      title: 'Saving for Retirement: A Guide',
      imageUrl: '/blog.jpg',
      excerpt: 'Plan your retirement with our comprehensive guide on saving and investing for your golden years.',
      link: '/blog/retirement',
    },
    // ... (rest of blogPosts)
  ];

  const RecentPosts = () => (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">Recent Posts</h5>
        <ul className="list-unstyled">
          {blogPosts.slice(0, 5).map((post) => (
            <li key={post.id} className="mb-2">
              <a href={post.link}>{post.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const Categories = () => (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">Categories</h5>
        <ul className="list-unstyled">
          <li><a href="/category/budgeting">Budgeting</a></li>
          <li><a href="/category/investing">Investing</a></li>
          <li><a href="/category/credit">Credit</a></li>
          <li><a href="/category/retirement">Retirement</a></li>
          <li><a href="/category/debt">Debt Management</a></li>
        </ul>
      </div>
    </div>
  );

  return (
    <>
    <div className="container" style={{ marginTop: '85px' }}>
      <h1 className="text-center text-primary mb-4">Finance Blog</h1>

      <div className="row">
        {/* Main Content Area */}
        <div className="col-md-8">
          {/* Main Content (Featured Articles, Blog Posts, etc.) */}
          <div className="row">
            {blogPosts.map((post) => (
              <div key={post.id} className="col-md-6 mb-4">
                <div className="card h-100">
                  <img src={post.imageUrl} className="card-img-top" alt={post.title} />
                  <div className="card-body">
                    <h5 className="card-title">{post.title}</h5>
                    <p className="card-text">{post.excerpt}</p>
                    <a href={post.link} className="btn btn-warning">Read More</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Section */}
        <aside className="col-md-4">
          <RecentPosts />
          <Categories />
        </aside>
      </div>
    </div>
    <footer className="bg-dark text-white text-center py-3 mt-5">
    <div className="container">
      <p>&copy; {new Date().getFullYear()} Rupee Finance. All rights reserved.</p>
    </div>
  </footer>
  </>
  );
}

export default FinanceBlog;