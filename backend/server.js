const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const skills = [
  "Kubernetes",
  "Docker",
  "AWS",
  "Linux",
  "Terraform",
  "Jenkins",
  "GitHub Actions",
  "Prometheus",
  "Grafana",
  "CI/CD",
  "Shell Scripting",
  "Ansible"
];

const domains = [
  {
    id: 1,
    title: "DevOps Engineer",
    description:
      "Building and automating CI/CD pipelines, infrastructure as code, containerized applications, and Kubernetes-based deployments.",
    tools: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins"
    ]
  },

  {
    id: 2,
    title: "SRE Engineer",
    description:
      "Focused on monitoring, reliability engineering, observability, performance optimization, and production-grade infrastructure stability.",
    tools: [
      "Prometheus",
      "Grafana",
      "Alertmanager",
      "Loki"
    ]
  },

  {
    id: 3,
    title: "MLOps Engineer",
    description:
      "Exploring scalable ML infrastructure, Kubernetes-based ML pipelines, model deployment, and ML workflow automation.",
    tools: [
      "Kubeflow",
      "MLflow",
      "Python",
      "KServe"
    ]
  }
];

const projects = [
  {
    id: 1,
    title: "KubeStarter Platform",

    description:
      "Designed and deployed a multi-tier cloud-native application on Kubernetes using kubeadm cluster setup, Docker containerization, YAML manifests, NodePort services, and autoscaling concepts.",

    stack: [
      "Kubernetes",
      "Docker",
      "YAML",
      "kubeadm",
      "NodePort"
    ],

    status: "Running",

    category: "DevOps"
  },

  {
    id: 2,
    title: "CI/CD Automation Pipeline",

    description:
      "Implemented automated CI/CD workflow using Jenkins, GitHub, and Docker for container build, testing, and deployment automation.",

    stack: [
      "Jenkins",
      "Docker",
      "GitHub Actions",
      "Linux"
    ],

    status: "Healthy",

    category: "Automation"
  },

  {
    id: 3,
    title: "AWS Cloud Infrastructure",

    description:
      "Designed scalable AWS infrastructure architecture using EC2, VPC, IAM, and Load Balancer concepts for production-style deployment.",

    stack: [
      "AWS",
      "EC2",
      "VPC",
      "IAM"
    ],

    status: "Active",

    category: "Cloud"
  }
];

const cluster = {
  controlPlane: "Ready",
  worker01: "Ready",
  worker02: "Ready",

  pods: [
    {
      name: "frontend-pod",
      status: "Running"
    },

    {
      name: "backend-pod",
      status: "Running"
    },

    {
      name: "prometheus",
      status: "Running"
    },

    {
      name: "grafana",
      status: "Running"
    }
  ]
};

app.get("/", (req, res) => {

  res.json({
    message: "DevOps Portfolio Backend Running"
  });

});

app.get("/health", (req, res) => {

  res.json({
    status: "UP",
    service: "portfolio-backend",
    uptime: process.uptime()
  });

});

app.get("/skills", (req, res) => {

  res.json(skills);

});

app.get("/domains", (req, res) => {

  res.json(domains);

});

app.get("/projects", (req, res) => {

  res.json(projects);

});

app.get("/cluster", (req, res) => {

  res.json(cluster);

});

const PORT = 3000;

app.listen(PORT, () => {

  console.log(`
========================================
 DevOps Portfolio Backend Started
========================================

 Server Running  : http://localhost:${PORT}
 Health Check    : /health
 Skills API      : /skills
 Domains API     : /domains
 Projects API    : /projects
 Cluster API     : /cluster

========================================
`);

});