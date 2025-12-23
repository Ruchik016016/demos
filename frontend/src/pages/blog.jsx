import React from "react";
import "./blog.css";
import 'bootstrap/dist/css/bootstrap.min.css';


const blogs = [
  {
    id: 1,
    title: "Delivering Kisses And Miracles",
    img: "https://i.pinimg.com/1200x/52/70/08/5270083d9ade37cd63a923a302160775.jpg",
  },
  {
    id: 2,
    title: "Make Grilling A Healthy Experience",
    img: "https://i.pinimg.com/1200x/16/d9/83/16d983c3063029ecfdb5cf53047d2884.jpg",
  },
  {
    id: 3,
    title: "Bbq Myths Getting You Down",
    img: "https://images.unsplash.com/photo-1551218808-94e220e084d2",
  },
  {
    id: 4,
    title: "Keep That Cooking Area Clean",
    img: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488",
  },
];

export default function Blog() {
  return (
    <>
     

      {/* Page Title */}
      <div className="container my-4">
        <h2 className="fw-bold">Blog</h2>
        <p>Home / Blog</p>
      </div>

      {/* Content */}
      <div className="container">
        <div className="row">
          {/* Blog Posts */}
          <div className="col-md-8">
            {blogs.map((blog) => (
              <div className="blog-card mb-5" key={blog.id}>
                <img src={blog.img} className="img-fluid" />
                <span className="badge bg-warning mt-3">Recipes</span>
                <h3 className="mt-3">{blog.title}</h3>
                <p className="text-muted">
                  Here are fun and easy to grow. When harvested they make even
                  the simplest meal seem like a gourmet delight.
                </p>
                <a className="read-more">READ MORE</a>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="col-md-4">
            <input
              className="form-control mb-4"
              placeholder="Enter keyword"
            />

            <h6 className="sidebar-title">FOLLOW ME</h6>
            <div className="social-icons mb-4">
              <span>f</span><span>t</span><span>i</span>
            </div>

            <h6 className="sidebar-title">POPULAR POSTS</h6>
            <ul className="list-unstyled">
              <li>Why Myths Getting You Down</li>
              <li>Save Money The Crock Pot Way</li>
              <li>Grilling Tips For The Dog Days</li>
            </ul>

            <h6 className="sidebar-title">CATEGORIES</h6>
            <ul className="list-unstyled">
              <li>Recipes</li>
              <li>Guides</li>
              <li>News</li>
              <li>Videos</li>
            </ul>

            <h6 className="sidebar-title">NEWSLETTER</h6>
            <input className="form-control mb-2" placeholder="Your email" />
            <button className="btn btn-dark w-100">SUBSCRIBE</button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer text-white text-center mt-5 p-4">
        <p>© 2025 Cake Blog</p>
      </footer>
    </>
  );
}
