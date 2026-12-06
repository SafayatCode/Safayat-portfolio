// Run once: npm run seed
// Edit the projects below with your real details, then run again to refresh.
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
  {
    title: 'GERM course project',
    description: 'Research work completed as part of the GERM course. Add the topic, your role and the result here.',
    status: 'Completed',
    tools: [],
    order: 1
  },
  {
    title: 'Ongoing research',
    description: 'A research project currently in progress. Add the topic and your role here.',
    status: 'In progress',
    tools: [],
    order: 2
  }
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  await Project.deleteMany({});
  await Project.insertMany(projects);
  console.log(`Seeded ${projects.length} projects`);
  await mongoose.disconnect();
})();
