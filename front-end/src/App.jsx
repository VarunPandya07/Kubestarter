import { useEffect, useState } from "react";

export default function App() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {

    fetch("http://localhost:3000/projects")

      .then((response) => response.json())

      .then((data) => {
        setProjects(data);
      })

      .catch((error) => {
        console.log(error);
      });

  }, []);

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
      title: "DevOps Engineer",
      description:
        "Building and automating CI/CD pipelines, infrastructure as code, containerized applications, and Kubernetes-based deployments.",
      tools: ["Docker", "Kubernetes", "Terraform", "Jenkins"]
    },

    {
      title: "SRE Engineer",
      description:
        "Focused on monitoring, reliability engineering, observability, performance optimization, and production-grade infrastructure stability.",
      tools: ["Prometheus", "Grafana", "Alertmanager", "Loki"]
    },

    {
      title: "MLOps Engineer",
      description:
        "Exploring scalable ML infrastructure, Kubernetes-based ML pipelines, model deployment, and ML workflow automation.",
      tools: ["Kubeflow", "MLflow", "Python", "KServe"]
    }
  ];

  return (

    <div className="min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">

      {/* NAVBAR */}

      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-green-500/10">

        <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-green-400 tracking-wider">

            vp@devops:~

          </h1>

          <div className="hidden md:flex gap-10 text-gray-400">

            <a
              href="#home"
              className="hover:text-green-400 transition"
            >
              Home
            </a>

            <a
              href="#skills"
              className="hover:text-green-400 transition"
            >
              Skills
            </a>

            <a
              href="#projects"
              className="hover:text-green-400 transition"
            >
              Projects
            </a>

            <a
              href="#engineering"
              className="hover:text-green-400 transition"
            >
              Engineering
            </a>

            <a
              href="#contact"
              className="hover:text-green-400 transition"
            >
              Contact
            </a>

          </div>

        </div>

      </nav>

      {/* HERO */}

      <section
        id="home"
        className="px-8 py-24 border-b border-green-500/10 relative"
      >

        <div className="absolute inset-0 opacity-10">

          <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 rounded-full blur-3xl"></div>

          <div className="absolute bottom-10 right-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>

        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

          {/* LEFT */}

          <div>

            <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/20 px-5 py-3 rounded-full text-green-400 mb-8">

              ⚡ DevOps • SRE • MLOps Engineer

            </div>

            <h1 className="text-6xl md:text-8xl font-extrabold leading-tight text-green-400">

              Varun Pandya

            </h1>

            <p className="mt-6 text-2xl text-gray-400 font-mono">

              Automate. Orchestrate. Scale. Repeat.

            </p>

            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">

              DevOps Engineer with 6 months of hands-on experience
              in cloud-native infrastructure, Kubernetes orchestration,
              CI/CD automation, Linux administration,
              observability, and scalable infrastructure systems.

            </p>

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="#projects"
                className="bg-green-500 hover:bg-green-400 text-black px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/30"
              >

                Explore Projects →

              </a>

              <a
                href="#engineering"
                className="border border-gray-700 hover:border-green-400 px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-green-500/10 hover:scale-105"
              >

                cat about.txt

              </a>

            </div>

            {/* SKILLS */}

            <div
              id="skills"
              className="grid grid-cols-3 md:grid-cols-4 gap-4 mt-14"
            >

              {skills.map((skill) => (

                <div
                  key={skill}
                  className="bg-gray-900/70 border border-gray-800 rounded-2xl p-4 text-center hover:border-green-400 hover:-translate-y-2 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 cursor-pointer"
                >

                  <p className="text-sm font-medium">
                    {skill}
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* TERMINAL */}

          <div className="bg-[#020817] border border-green-500/20 rounded-[30px] overflow-hidden shadow-2xl shadow-green-500/10">

            <div className="flex items-center gap-3 px-8 py-5 border-b border-green-500/10">

              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>

              <span className="ml-5 text-gray-500 font-mono">
                kubernetes-cluster-status.sh
              </span>

            </div>

            <div className="p-8 font-mono text-green-400 text-sm md:text-base space-y-8">

              <div>

                <p>$ kubectl get nodes</p>

                <div className="mt-5 space-y-3 text-gray-300">

                  <p>control-plane &nbsp;&nbsp; Ready</p>

                  <p>worker-01 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Ready</p>

                  <p>worker-02 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Ready</p>

                </div>

              </div>

              <div>

                <p>$ kubectl get pods --all-namespaces</p>

                <div className="mt-5 space-y-3 text-gray-300">

                  <p>frontend-pod &nbsp;&nbsp; Running</p>

                  <p>backend-pod &nbsp;&nbsp;&nbsp; Running</p>

                  <p>prometheus &nbsp;&nbsp;&nbsp; Running</p>

                  <p>grafana &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Running</p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* PROJECTS */}

      <section
        id="projects"
        className="px-8 py-24 border-b border-green-500/10"
      >

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold mb-16">

            Projects

          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {projects.map((project) => (

              <div
                key={project.id}
                className="bg-gray-900/70 border border-gray-800 rounded-[30px] p-10 hover:border-green-400 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500"
              >

                <div className="flex justify-between items-center">

                  <h3 className="text-3xl font-bold text-green-400">

                    {project.title}

                  </h3>

                  <span className="text-xs bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full text-green-400">

                    {project.status}

                  </span>

                </div>

                <p className="mt-6 text-gray-400 leading-relaxed">

                  {project.description}

                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {project.stack.map((tech) => (

                    <span
                      key={tech}
                      className="bg-black border border-green-500/20 px-4 py-2 rounded-xl text-sm hover:bg-green-500/10 transition"
                    >

                      {tech}

                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ENGINEERING */}

      <section
        id="engineering"
        className="px-8 py-24 border-b border-green-500/10"
      >

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold mb-16">

            Engineering Domains

          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {domains.map((domain) => (

              <div
                key={domain.title}
                className="bg-gray-900/70 border border-gray-800 rounded-[30px] p-10 hover:border-green-400 hover:-translate-y-3 hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500"
              >

                <h3 className="text-3xl font-bold text-green-400">

                  {domain.title}

                </h3>

                <p className="mt-6 text-gray-400 leading-relaxed">

                  {domain.description}

                </p>

                <div className="flex flex-wrap gap-3 mt-8">

                  {domain.tools.map((tool) => (

                    <span
                      key={tool}
                      className="bg-black border border-green-500/20 px-4 py-2 rounded-xl text-sm hover:bg-green-500/10 transition"
                    >

                      {tool}

                    </span>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CONTACT */}

      <section
        id="contact"
        className="px-8 py-24"
      >

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-6xl font-bold mb-14">

            Contact

          </h2>

          <div className="flex flex-col md:flex-row justify-center gap-8">

            <a
              href="mailto:varunpandya3112@gmail.com"
              className="bg-[#081225] border border-gray-800 rounded-3xl px-10 py-6 hover:border-green-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300"
            >

              📧 Gmail

            </a>

            <a
              href="https://github.com/VarunPandya07"
              target="_blank"
              className="bg-[#081225] border border-gray-800 rounded-3xl px-10 py-6 hover:border-green-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300"
            >

              💻 GitHub

            </a>

            <a
              href="https://www.linkedin.com/in/varun-pandya-0566583b6/"
              target="_blank"
              className="bg-[#081225] border border-gray-800 rounded-3xl px-10 py-6 hover:border-green-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300"
            >

              🔗 LinkedIn

            </a>

          </div>

          <div className="mt-20 bg-[#020817] border border-green-500/10 rounded-3xl p-8 font-mono text-left text-gray-400">

            <span className="text-green-400">

              vp@devops:~$

            </span>

            &nbsp; Building reliable systems. Automating the future.

          </div>

        </div>

      </section>

    </div>

  );

}