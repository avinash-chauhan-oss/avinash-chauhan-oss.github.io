export interface Project {
  title: string;
  img: string;
  desc: string;
  badge: string;
  url?: string;
}

const github = 'https://github.com/avinash-chauhan-oss';

export const research: Project[] = [
  {
    title: 'Physics-Informed Neural Networks on Moving Boundaries',
    img: '/img/pinn.webp',
    desc: 'My major project, starting in January 2027. It asks how to choose and weight the training points of a neural network that solves a PDE when the boundary or the front moves. Reinforcement learning is one possible way to move the points.',
    badge: 'MAJOR PROJECT',
  },
  {
    title: 'Policy Gradients with Heavy-Tailed Inputs',
    img: '/img/heavy-tails.webp',
    desc: 'How simulator access and critics affect policy gradient methods in inventory and queueing problems, where a few inputs are extremely large. Reusing the same random inputs across runs prevents the large losses, while a critic helps only in part. Paper in preparation.',
    badge: 'IN PREPARATION',
  },
  {
    title: 'Minimal Reactomes of the Human Gut',
    img: '/img/gut.webp',
    desc: 'Work from my summer 2026 internship with Prof. Karthik Raman at IIT Madras. I study how 52 gut bacteria models interact in pairs when each one is reduced to the smallest set of reactions it needs to grow. Paper in preparation.',
    badge: 'IIT MADRAS',
  },
  {
    title: 'When Does Deep RL Beat Closed-Form Market Making?',
    img: '/img/market-making.webp',
    desc: 'A simulated market where the best strategy can be computed exactly. PPO matches the best strategy but never beats it when the model is correct, and it helps when the model is wrong in a way that changes the best strategy. Preprint on SSRN (7765341).',
    badge: 'PREPRINT',
    url: `${github}/RL-for-Market-Making`,
  },
];

export const smaller: Project[] = [
  {
    title: 'Predator-Prey Dynamics (Lotka-Volterra)',
    img: '/img/lotka-volterra.webp',
    desc: 'Fits the Lotka-Volterra equations to 21 years of Hudson Bay hare and lynx data, then studies the equilibrium and the phase portrait of the fitted model.',
    badge: 'ODEs',
    url: `${github}/Lotka-Volterra-Simulation`,
  },
  {
    title: 'Malaria Detection from Blood Cell Images',
    img: '/img/malaria.webp',
    desc: 'A small convolutional neural network in TensorFlow that separates infected and healthy cells, with a test accuracy of 95.3%.',
    badge: 'DEEP LEARNING',
    url: `${github}/Malaria-Detection-CNN`,
  },
  {
    title: 'Classical-Quantum Hybrid Classifier',
    img: '/img/quantum.webp',
    desc: 'An early experiment with Debashis Saikia that compares data points through the overlap of quantum states, built in Qiskit and run on a simulator. Shown at the Anvesha 2025 Science Expo.',
    badge: 'QUANTUM',
    url: `${github}/Anvesha-2025-Science-Expo-Project`,
  },
  {
    title: 'Customer Segmentation',
    img: '/img/customers.webp',
    desc: 'Groups 200 mall customers by age, income and spending score with PCA and K-Means.',
    badge: 'CLUSTERING',
    url: `${github}/Customer-Segmentation-Analysis`,
  },
];
