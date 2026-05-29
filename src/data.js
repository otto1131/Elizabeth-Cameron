// src/data.js

// =============================================================================
// AUTHOR DATA (for About, Contact, Hero components)
// =============================================================================
export const author = {
  name: "Elizabeth Cameron",
  tagline: "Artist • Writer • Dreamer",
  email: "mamadragon3.ec@gmail.com",
  phone: "(320) 515-9303",
  photo: "/src/assets/images/author-photo.jpg",
  bio: `My children inspired me to write and illustrate this story as something they can pass on to their children and grandchildren and leave a legacy of how much I love them. I am an artist and a writer. I want to give my girls something they can be proud of because they are the inspiration for this book.`,
  social: {
    instagram: "#",
    facebook: "#",
    goodreads: "#"
  }
};

// ✅ ALIAS EXPORT: Components import { authorData } - this maps to author
export const authorData = {
  name: author.name,
  authorImage: author.photo, // Map photo → authorImage for Hero.jsx
  heroQuote: "Every brushstroke and every word comes from a place of deep love for my children.", // Added for Hero.jsx
  aboutFull: author.bio, // Map bio → aboutFull for About.jsx
  email: author.email,
  phone: author.phone,
  tagline: author.tagline,
  social: author.social
};

// =============================================================================
// BOOK DATA (for Book.jsx component)
// =============================================================================
export const book = {
  title: "Teddy Bear Dreams",
  subtitle: "A Heartwarming Tale of Love, Imagination & Legacy",
  cover: "/BOOK.jpg",
  
  // Description fields for tabs
  description: `In the soft glow of moonlight, a little girl whispers her biggest dreams to her beloved teddy bear. What begins as a bedtime ritual becomes a magical journey through starlit skies, whispering forests, and oceans of possibility.`,
  longDescription: `"Teddy Bear Dreams" is more than a children's book—it's a timeless keepsake. Illustrated with Elizabeth Cameron's tender, whimsical art, each page invites young readers to believe in their own magic while feeling the enduring warmth of a parent's love. Perfect for bedtime stories, gift-giving, or building a family library that celebrates imagination, connection, and the dreams we pass from one generation to the next.`,
  
  // Details tab fields
  isbn: "978-1-XXXX-XXXX-X",
  publishDate: "October 2024",
  pages: 32,
  format: "Hardcover, eBook",
  ageRange: "Ages 3-8",
  price: "$18.99",
  
  // Features tab (array for mapping)
  features: [
    "Hand-illustrated watercolor artwork by the author",
    "Rhyming text perfect for read-aloud moments",
    "Gentle themes of love, courage, and family legacy",
    "High-quality paper and binding for lasting keepsake"
  ],
  
  // CTA button links
  buyLink: "https://www.amazon.com/TEDDY-BEAR-DREAMS-DISCOVERING-YOURSELF/dp/1641113472",
  previewLink: "#preview",
  
  // Availability badges (optional enhancement)
  availability: [
    { platform: "Amazon", url: "#", badge: "Bestseller" },
    { platform: "Barnes & Noble", url: "#" },
    { platform: "Bookshop.org", url: "#", badge: "Support Local" }
  ]
};

// =============================================================================
// TESTIMONIALS (for future Reviews section)
// =============================================================================
export const testimonials = [
  /*
  {
    name: "Sarah M., Parent",
    text: "My daughter asks for 'Teddy Bear Dreams' every night. The illustrations are so soft and loving—it feels like a hug in book form.",
    rating: 5
  },
  {
    name: "Teacher's Pick - Little Sprouts Preschool",
    text: "A beautiful tool for teaching empathy and imagination. The rhymes flow perfectly for group reading time.",
    rating: 5
  }
  */
];

// =============================================================================
// CONTACT CONFIG (for Contact.jsx form)
// =============================================================================
export const contact = {
  heading: "Let's Connect",
  subheading: "For book signings, school visits, or just to share your child's dream story",
  formFields: [
    { name: "name", label: "Your Name", type: "text", required: true },
    { name: "email", label: "Email Address", type: "email", required: true },
    { name: "subject", label: "Subject", type: "text", required: true },
    { name: "message", label: "Your Message", type: "textarea", required: true, rows: 5 }
  ],
  directContact: [
    { 
      icon: "mail", 
      label: "Email", 
      value: author.email, 
      action: `mailto:${author.email}` 
    },
    { 
      icon: "phone", 
      label: "Phone", 
      value: author.phone, 
      action: `tel:${author.phone.replace(/\D/g, '')}` 
    }
  ]
};

// =============================================================================
// NAVIGATION (for Header/Navbar component)
// =============================================================================
export const navLinks = [
  { name: "Home", href: "#home" },    // Updated to match Hero.jsx id="home"
  { name: "About", href: "#about" },
  { name: "Book", href: "#book" },
  { name: "Contact", href: "#contact" }
];