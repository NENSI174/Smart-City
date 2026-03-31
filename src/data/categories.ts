export interface IssueCategory {
    slug: string;
    title: string;
    desc: string;
    img: string;
  }
  
  export const ISSUE_CATEGORIES: IssueCategory[] = [
    { 
      slug: "road",
      title: "Roads & Potholes", 
      desc: "Broken roads and deep potholes cause accidents and damage vehicles. Report any road damage in your area to help us fix them quickly for safer travel.",
      img: "https://as2.ftcdn.net/v2/jpg/07/25/22/31/1000_F_725223153_cAJpLhacSQo2hlUbjpgJniQgbnAI0c4x.jpg" 
    },
    { 
      slug: "water",
      title: "Water Supply & Leaks", 
      desc: "Clean water is precious. If you see a leaking pipe, water wastage, or have no water supply in your building, report it here to save every drop.",
      img: "https://www.aspe.org/pipeline/wp-content/uploads/sites/2/2020/03/pipe_leak_underground.jpg" 
    },
    { 
      slug: "garbage",
      title: "Garbage & Waste", 
      desc: "Piles of trash and overflowing dustbins make our city dirty and spread diseases. Help our cleaning teams by reporting garbage spots that need attention.",
      img: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=1200" 
    },
    {
      slug: "electricity",
      title: "Electricity & Lighting",
      desc: "Dark streets or hanging live wires are very dangerous. Report broken street lights or power issues to keep your neighborhood safe and bright.",
      img: "https://c7.uihere.com/files/328/206/445/industrial-mess-electric-power.jpg"
    },
    { 
      slug: "animals",
      title: "Stray Animal Support",  
      desc: "If you see injured stray animals or a dangerous animal situation on the road, notify our rescue teams to ensure safety for both humans and animals.",
      img: "https://media.istockphoto.com/id/1157838628/photo/dog-tug-of-war-game-in-summer.jpg?s=170667a&w=0&k=20&c=KOEMT3REHJYBzPiApOpGSk_JPppLDlPWjO543YBSJJY="
    },
  ];