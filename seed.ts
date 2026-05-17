import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const seedProperties = [
  {
    title: "The Heritage Mansion",
    price: 15500000000,
    location: "Kebayoran Baru, Jakarta Selatan",
    beds: 5,
    baths: 6,
    size: 450,
    landSize: 600,
    type: "house",
    status: "sale",
    images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800"],
    agentId: "agent1",
    features: ["Pool", "Garden"],
    createdAt: new Date().toISOString()
  },
  {
    title: "Skylight Penthouse",
    price: 8200000000,
    location: "Sudirman, Jakarta Pusat",
    beds: 3,
    baths: 3,
    size: 180,
    landSize: 200,
    type: "apartment",
    status: "sale",
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800"],
    agentId: "agent1",
    features: ["City View", "Gym"],
    createdAt: new Date().toISOString()
  }
];

async function seed() {
  console.log("Seeding database...");
  for (const p of seedProperties) {
    await addDoc(collection(db, "properties"), p);
  }
  console.log("Seeding complete.");
}

seed();
