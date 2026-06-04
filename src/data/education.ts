export interface EducationalVideo {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
}

const fallbackImages = [
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598256989800-fea5ce514b6c?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1574482620826-40685ca5ebe2?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop"
];

export const educationalVideos: EducationalVideo[] = [
  {
    id: "edu-1",
    title: "What Causes Cavities?",
    description: "Learn how cavities form and the science behind tooth decay.",
    url: "https://youtube.com/shorts/BMdGqBa7O7E?si=JifElF-VQmddV_iu",
    category: "Prevention",
    imageUrl: "https://img.youtube.com/vi/BMdGqBa7O7E/hqdefault.jpg"
  },
  {
    id: "edu-2",
    title: "How to Prevent Tooth Decay",
    description: "Discover actionable steps to stop tooth decay before it starts.",
    url: "https://youtube.com/shorts/R7LWQlLTnSM?si=BEG6vTIWYe-L4Ru5",
    category: "Prevention",
    imageUrl: "https://img.youtube.com/vi/R7LWQlLTnSM/hqdefault.jpg"
  },
  {
    id: "edu-3",
    title: "Signs You Need a Root Canal",
    description: "Learn to recognize the symptoms that indicate you might need a root canal.",
    url: "https://youtube.com/shorts/Aqb6Re3oJ0Q?si=IS-HnrfNlHAMMSKv",
    category: "Treatments",
    imageUrl: "https://img.youtube.com/vi/Aqb6Re3oJ0Q/hqdefault.jpg"
  },
  {
    id: "edu-4",
    title: "Root Canal Explained in 60 Seconds",
    description: "A quick, visual breakdown of the root canal procedure.",
    url: "https://youtube.com/shorts/6UZdC-Rb294?si=kEM8m5BmiervOiiG",
    category: "Treatments",
    imageUrl: "https://img.youtube.com/vi/6UZdC-Rb294/hqdefault.jpg"
  },
  {
    id: "edu-5",
    title: "Why Do Teeth Turn Yellow?",
    description: "Understand the common causes of teeth discoloration.",
    url: "https://youtube.com/shorts/TZw7icqkoOk?si=SLgKv5b-0LvAQtHC",
    category: "Cosmetic",
    imageUrl: "https://img.youtube.com/vi/TZw7icqkoOk/hqdefault.jpg"
  },
  {
    id: "edu-6",
    title: "Teeth Whitening Facts",
    description: "Separate fact from fiction when it comes to whitening your teeth.",
    url: "https://youtube.com/shorts/N4VsqOKzrXc?si=oITBqZcRTItHp8GH",
    category: "Cosmetic",
    imageUrl: "https://img.youtube.com/vi/N4VsqOKzrXc/hqdefault.jpg"
  },
  {
    id: "edu-7",
    title: "How Often Should You Brush?",
    description: "Find out the optimal brushing frequency for a healthy smile.",
    url: "https://youtube.com/shorts/mcVHRSwZNnc?si=dMIMzj8AuwQejX4x",
    category: "Hygiene",
    imageUrl: "https://img.youtube.com/vi/mcVHRSwZNnc/hqdefault.jpg"
  },
  {
    id: "edu-8",
    title: "Correct Way to Brush Teeth",
    description: "Master the proper brushing technique recommended by dentists.",
    url: "https://youtube.com/shorts/WvEY56EPZ5s?si=YWR5MresIlh5Ftzs",
    category: "Hygiene",
    imageUrl: "https://img.youtube.com/vi/WvEY56EPZ5s/hqdefault.jpg"
  },
  {
    id: "edu-9",
    title: "Correct Way to Floss",
    description: "Learn how to floss effectively to remove hidden plaque.",
    url: "https://youtube.com/shorts/31BW1Ea0YBA?si=Y9W2PDTHaFKLogy4",
    category: "Hygiene",
    imageUrl: "https://img.youtube.com/vi/31BW1Ea0YBA/hqdefault.jpg"
  },
  {
    id: "edu-10",
    title: "Is Mouthwash Necessary?",
    description: "Discover if mouthwash is a must-have in your daily routine.",
    url: "https://youtube.com/shorts/zTcaeh_Bwn0?si=rs3xT_GWOzIRALqB",
    category: "Hygiene",
    imageUrl: "https://img.youtube.com/vi/zTcaeh_Bwn0/hqdefault.jpg"
  },
  {
    id: "edu-11",
    title: "What Causes Bad Breath?",
    description: "Explore the root causes of bad breath and how to treat it.",
    url: "https://youtube.com/shorts/kQ5mRro_PqI?si=wwN7iZ0-jb89DciJ",
    category: "Prevention",
    imageUrl: "https://img.youtube.com/vi/kQ5mRro_PqI/hqdefault.jpg"
  },
  {
    id: "edu-12",
    title: "Wisdom Teeth Explained",
    description: "Everything you need to know about your third molars.",
    url: "https://youtube.com/shorts/T_KlmRtjjbg?si=BRTQPYOpLtEZ15lX",
    category: "Treatments",
    imageUrl: "https://img.youtube.com/vi/T_KlmRtjjbg/hqdefault.jpg"
  },
  {
    id: "edu-13",
    title: "Dental Implants Explained",
    description: "Learn how dental implants provide a permanent solution for missing teeth.",
    url: "https://www.youtube.com/results?search_query=dental+implants+explained+youtube+shorts",
    category: "Restoration",
    imageUrl: fallbackImages[0]
  },
  {
    id: "edu-14",
    title: "How Braces Move Teeth",
    description: "A fascinating look at the mechanics behind braces.",
    url: "https://www.youtube.com/results?search_query=how+braces+work+youtube+shorts",
    category: "Orthodontics",
    imageUrl: fallbackImages[1]
  },
  {
    id: "edu-15",
    title: "Invisalign vs Braces",
    description: "Compare clear aligners and traditional braces to see what's best for you.",
    url: "https://www.youtube.com/results?search_query=invisalign+vs+braces+youtube+shorts",
    category: "Orthodontics",
    imageUrl: fallbackImages[2]
  },
  {
    id: "edu-16",
    title: "What Is Gum Disease?",
    description: "Understand gingivitis, periodontitis, and how to prevent them.",
    url: "https://www.youtube.com/results?search_query=gum+disease+explained+youtube+shorts",
    category: "Prevention",
    imageUrl: fallbackImages[3]
  },
  {
    id: "edu-17",
    title: "Bleeding Gums Warning Signs",
    description: "Learn what bleeding gums mean and when to see a dentist.",
    url: "https://www.youtube.com/results?search_query=bleeding+gums+warning+signs+youtube+shorts",
    category: "Prevention",
    imageUrl: fallbackImages[4]
  },
  {
    id: "edu-18",
    title: "Tooth Sensitivity Causes",
    description: "Find out why hot or cold foods hurt your teeth.",
    url: "https://www.youtube.com/results?search_query=tooth+sensitivity+causes+youtube+shorts",
    category: "Prevention",
    imageUrl: fallbackImages[5]
  },
  {
    id: "edu-19",
    title: "Foods That Damage Teeth",
    description: "Discover which common foods are secretly harming your enamel.",
    url: "https://www.youtube.com/results?search_query=foods+that+damage+teeth+youtube+shorts",
    category: "Diet",
    imageUrl: fallbackImages[0]
  },
  {
    id: "edu-20",
    title: "Best Foods for Healthy Teeth",
    description: "Learn which foods strengthen your teeth and gums naturally.",
    url: "https://www.youtube.com/results?search_query=best+foods+for+healthy+teeth+youtube+shorts",
    category: "Diet",
    imageUrl: fallbackImages[1]
  },
  {
    id: "edu-21",
    title: "Dental Myths Debunked",
    description: "We bust common myths about dental care and oral hygiene.",
    url: "https://www.youtube.com/results?search_query=dental+myths+debunked+youtube+shorts",
    category: "General",
    imageUrl: fallbackImages[2]
  },
  {
    id: "edu-22",
    title: "What Happens During a Dental Cleaning?",
    description: "A step-by-step walkthrough of a professional dental cleaning.",
    url: "https://www.youtube.com/results?search_query=dental+cleaning+explained+youtube+shorts",
    category: "Treatments",
    imageUrl: fallbackImages[3]
  },
  {
    id: "edu-23",
    title: "How Sugar Damages Teeth",
    description: "The science behind why sugar leads to cavities.",
    url: "https://www.youtube.com/results?search_query=how+sugar+damages+teeth+youtube+shorts",
    category: "Diet",
    imageUrl: fallbackImages[4]
  },
  {
    id: "edu-24",
    title: "Children's Dental Care Tips",
    description: "Essential advice for keeping your child's smile healthy.",
    url: "https://www.youtube.com/results?search_query=children+dental+care+tips+youtube+shorts",
    category: "Pediatric",
    imageUrl: fallbackImages[5]
  },
  {
    id: "edu-25",
    title: "Emergency Dental Problems",
    description: "What to do immediately in a dental emergency.",
    url: "https://www.youtube.com/results?search_query=dental+emergency+tips+youtube+shorts",
    category: "Emergency",
    imageUrl: fallbackImages[0]
  }
];
