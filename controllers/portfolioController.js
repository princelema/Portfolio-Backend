// Portfolio Data
const portfolioData = {
  profile: {
    name: "Prince Lema",
    title: "Developer & Data Scientist",
    email: "princeavivi@gmail.com",
    phone: "+255 754 877 711",
    location: "Dar es Salaam, Tanzania",
    bio: "I craft exceptional digital experiences through innovative solutions and cutting-edge technologies. Passionate about building scalable applications that make a difference.",
    experience: "2+ Years",
    projectsCompleted: 10,
    social: {
      github: "https://github.com/princelema",
      linkedin: "https://linkedin.com/in/princelema",
      whatsapp: "https://wa.me/255754877711"
    }
  },
  skills: {
    frontend: [
      { name: "HTML5 & CSS3", level: 95 },
      { name: "JavaScript/TypeScript", level: 90 },
      { name: "React & Next.js", level: 88 },
      { name: "Vite.js", level: 82 }
    ],
    backend: [
      { name: "Node.js & Express", level: 92 },
      { name: "Python & Django", level: 85 },
      { name: "PostgreSQL & MongoDB", level: 87 },
      { name: "GraphQL & REST APIs", level: 89 }
    ],
    tools: ["Git", "Docker", "AWS", "Figma", "Linux", "CI/CD"]
  },
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack online shopping platform with real-time inventory, payment integration, and admin dashboard.",
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Fitness Tracking App",
      description: "Mobile application for tracking workouts, nutrition, and health metrics with AI-powered recommendations.",
      category: "mobile",
      technologies: ["React Native", "Firebase", "TensorFlow"],
      liveUrl: "#",
      githubUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      description: "Real-time data visualization platform with customizable widgets, reports, and automated insights.",
      category: "web",
      technologies: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
      imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
    }
  ],
  qualifications: [
    {
      id: 1,
      type: "education",
      period: "2023 - 2026",
      title: "Bachelor Degree of Data Science",
      institution: "Eastern Africa Statistical Training Centre",
      description: "Specialized in Software Development and Distributed Systems.",
      highlights: ["Advanced Algorithms", "Machine Learning", "System Design"]
    },
    {
      id: 2,
      type: "education",
      period: "2024 - 2025",
      title: "Online Studies in Software Development",
      institution: "CodeAcademy",
      description: "Foundation in computer science principles, software development methodologies, and system architecture.",
      highlights: ["Data Structures", "Web Development", "Database Systems"]
    },
    {
      id: 3,
      type: "certification",
      period: "2023",
      title: "AWS Certified Solutions Architect",
      institution: "Amazon Web Services",
      description: "Professional certification demonstrating expertise in designing distributed systems on AWS.",
      highlights: ["Architecture Design", "Security Best Practices", "Cost Optimization"]
    }
  ]
};

// Controller Functions
const getProfile = (req, res) => {
  try {
    res.json({
      success: true,
      data: portfolioData.profile
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch profile' 
    });
  }
};

const getSkills = (req, res) => {
  try {
    res.json({
      success: true,
      data: portfolioData.skills
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch skills' 
    });
  }
};

const getProjects = (req, res) => {
  try {
    const { category } = req.query;
    let projects = portfolioData.projects;
    
    if (category && category !== 'all') {
      projects = projects.filter(p => p.category === category);
    }
    
    res.json({
      success: true,
      count: projects.length,
      data: projects
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch projects' 
    });
  }
};

const getProjectById = (req, res) => {
  try {
    const project = portfolioData.projects.find(p => p.id === parseInt(req.params.id));
    
    if (!project) {
      return res.status(404).json({ 
        success: false, 
        error: 'Project not found' 
      });
    }
    
    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch project' 
    });
  }
};

const getQualifications = (req, res) => {
  try {
    const { type } = req.query;
    let qualifications = portfolioData.qualifications;
    
    if (type) {
      qualifications = qualifications.filter(q => q.type === type);
    }
    
    res.json({
      success: true,
      count: qualifications.length,
      data: qualifications
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch qualifications' 
    });
  }
};

const submitContactForm = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    
    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        error: 'All fields are required' 
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Invalid email format' 
      });
    }
    
    console.log('📧 Contact Form Submission:');
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Subject:', subject);
    console.log('Message:', message);
    
    // In production, you would send an email using nodemailer
    // For now, we'll just log it and return success
    
    // Example of how to send email (uncomment and configure .env to use):
    /*
    const nodemailer = require('nodemailer');
    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });
    */
    
    res.json({
      success: true,
      message: 'Message sent successfully! I will get back to you soon.',
      data: { name, email, subject, message }
    });
    
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to send message. Please try again later.' 
    });
  }
};

const healthCheck = (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
};

module.exports = {
  getProfile,
  getSkills,
  getProjects,
  getProjectById,
  getQualifications,
  submitContactForm,
  healthCheck
};