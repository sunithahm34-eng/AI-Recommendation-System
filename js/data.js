// ============================================
// AI RECOMMENDATION ENGINE
// data.js
// ============================================

const courses = [

{
    id:1,
    title:"Java Full Stack Development",
    category:"Programming",
    level:"Intermediate",
    duration:"Long",
    mood:"Productive",
    image:"https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    description:"Build enterprise web applications using Java, Spring Boot, Hibernate and MySQL."
},

{
    id:2,
    title:"Python for Beginners",
    category:"Programming",
    level:"Beginner",
    duration:"Short",
    mood:"Curious",
    image:"https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
    description:"Learn Python programming from scratch with hands-on exercises."
},

{
    id:3,
    title:"Artificial Intelligence Fundamentals",
    category:"Artificial Intelligence",
    level:"Beginner",
    duration:"Medium",
    mood:"Curious",
    image:"https://images.unsplash.com/photo-1677442136019-21780ecad995",
    description:"Introduction to Artificial Intelligence concepts and real-world applications."
},

{
    id:4,
    title:"Machine Learning with Python",
    category:"Artificial Intelligence",
    level:"Intermediate",
    duration:"Long",
    mood:"Focused",
    image:"https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    description:"Build machine learning models using Scikit-Learn and Pandas."
},

{
    id:5,
    title:"Deep Learning Masterclass",
    category:"Artificial Intelligence",
    level:"Advanced",
    duration:"Long",
    mood:"Focused",
    image:"https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1",
    description:"Master Neural Networks, CNNs and Deep Learning."
},

{
    id:6,
    title:"React Web Development",
    category:"Web Development",
    level:"Intermediate",
    duration:"Medium",
    mood:"Creative",
    image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description:"Create beautiful modern websites using React."
},

{
    id:7,
    title:"HTML & CSS Bootcamp",
    category:"Web Development",
    level:"Beginner",
    duration:"Short",
    mood:"Creative",
    image:"https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    description:"Design responsive websites using HTML5 and CSS3."
},

{
    id:8,
    title:"JavaScript Complete Guide",
    category:"Web Development",
    level:"Intermediate",
    duration:"Medium",
    mood:"Productive",
    image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    description:"Master JavaScript from fundamentals to advanced concepts."
},

{
    id:9,
    title:"Data Science with Python",
    category:"Data Science",
    level:"Intermediate",
    duration:"Long",
    mood:"Focused",
    image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    description:"Analyze data using NumPy, Pandas and Matplotlib."
},

{
    id:10,
    title:"SQL for Data Analysis",
    category:"Data Science",
    level:"Beginner",
    duration:"Short",
    mood:"Productive",
    image:"https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
    description:"Master SQL queries and database analysis."
},

{
    id:11,
    title:"Cyber Security Essentials",
    category:"Cyber Security",
    level:"Beginner",
    duration:"Medium",
    mood:"Curious",
    image:"https://images.unsplash.com/photo-1563986768609-322da13575f3",
    description:"Learn ethical hacking and security fundamentals."
},

{
    id:12,
    title:"Ethical Hacking",
    category:"Cyber Security",
    level:"Advanced",
    duration:"Long",
    mood:"Focused",
    image:"https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
    description:"Penetration testing, Kali Linux and network security."
},

{
    id:13,
    title:"Android Development",
    category:"Mobile Development",
    level:"Intermediate",
    duration:"Long",
    mood:"Creative",
    image:"https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",
    description:"Develop Android applications using Kotlin."
},

{
    id:14,
    title:"Flutter App Development",
    category:"Mobile Development",
    level:"Intermediate",
    duration:"Medium",
    mood:"Creative",
    image:"https://images.unsplash.com/photo-1551650975-87deedd944c3",
    description:"Create beautiful cross-platform mobile applications."
},

{
    id:15,
    title:"Cloud Computing Basics",
    category:"Programming",
    level:"Beginner",
    duration:"Medium",
    mood:"Curious",
    image:"https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    description:"Introduction to AWS, Azure and Google Cloud."
},

{
    id:16,
    title:"DevOps Essentials",
    category:"Programming",
    level:"Intermediate",
    duration:"Medium",
    mood:"Productive",
    image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
    description:"Docker, CI/CD, Jenkins and Kubernetes fundamentals."
},

{
    id:17,
    title:"UI/UX Design",
    category:"Web Development",
    level:"Beginner",
    duration:"Short",
    mood:"Creative",
    image:"https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
    description:"Learn modern interface and user experience design."
},

{
    id:18,
    title:"Big Data Analytics",
    category:"Data Science",
    level:"Advanced",
    duration:"Long",
    mood:"Focused",
    image:"https://images.unsplash.com/photo-1516321497487-e288fb19713f",
    description:"Apache Spark, Hadoop and Big Data ecosystems."
},

{
    id:19,
    title:"Computer Vision",
    category:"Artificial Intelligence",
    level:"Advanced",
    duration:"Long",
    mood:"Focused",
    image:"https://images.unsplash.com/photo-1526378722484-bd91ca387e72",
    description:"Image processing and object detection using OpenCV."
},

{
    id:20,
    title:"iOS Development with Swift",
    category:"Mobile Development",
    level:"Intermediate",
    duration:"Long",
    mood:"Creative",
    image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    description:"Build native iPhone and iPad applications using Swift."
}

];