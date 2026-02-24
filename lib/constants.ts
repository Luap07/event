export type EventItem ={
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
};

export const events: EventItem[] = [
    {image: '/images/event1.png', 
    title:"React Summit US 2025",
    slug: 'react-summit-us-2025',    
    location: 'San Francisco, CA, USA',
    date: '2025-11-07',
    time: '09:00 AM',
  
},

{
    image: '/images/event2.png',
    title:"Kube+Con + CloudNativeCon Europe 2026",
    slug: 'kubecon-cloudnativecon-europe-2026',
    location: 'vienna, Austria',
    date: '2026-05-12',
    time: '10:00 AM',
},
    {
    image: '/images/event3.png',
    title:"AWS re:Invent 2025",
    slug: 'aws-reinvent-2025', 
    location: 'location-3',
    date: '2025-12-01',
    time: '8:30 AM',

    },

    {
    image: '/images/event4.png',
    title:"Next.js Conf 2025",
    slug: 'nextjs-conf-2025',
    location: 'los angeles, CA, USA',
    date: '2025-10-15',
    time: '09:00 AM',
    },
    {
        image: '/images/event5.png',
        title:"Google I/O 2026",
        slug: 'google-io-2026', 
        location: 'Mountain View, CA, USA',
        date: '2026-05-18',
        time: '10:00 AM',
    },
    {
        image: '/images/event6.png',
        title:"Microsoft Build 2025",
        slug: 'microsoft-build-2025', 
        location: 'Seattle, WA, USA',
        date: '2025-11-20',
        time: '09:30 AM',
    },
   
]