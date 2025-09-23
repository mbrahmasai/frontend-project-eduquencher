import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";

type Module = {
  uid: string;
  title: string;
  roles?: string[];
  products?: string[];
  levels?: string[];
  level?: string;
  subjects?: string[];
  type?: string;
  durationInMinutes?: number;
  duration_in_minutes?: number;
  url?: string;
};

type Filters = {
  roles: string[];
  products: string[];
  levels: string[];
  subjects: string[];
  types: string[];
};

type SelectedFilters = {
  role: string;
  product: string;
  level: string;
  subject: string;
  type: string;
};

const MicrosoftCourses: React.FC = () => {
  const navigate = useNavigate();
  const [modules, setModules] = useState<Module[]>([]);
  const [filters, setFilters] = useState<Filters>({
    roles: [],
    products: [],
    levels: [],
    subjects: [],
    types: []
  });
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    role: "All",
    product: "All",
    level: "All",
    subject: "All",
    type: "All"
  });
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filteredModules, setFilteredModules] = useState<Module[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(20);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch("https://learn.microsoft.com/api/catalog?locale=en-us")
      .then((res) => res.json())
      .then((data) => {
        const modules: Module[] = data.modules || [];
        const learningPaths: Module[] = data.learningPaths || [];
        const allItems: Module[] = [...modules, ...learningPaths];

        const roles = new Set<string>();
        const products = new Set<string>();
        const levels = new Set<string>();
        const subjects = new Set<string>();
        const types = new Set<string>();

        allItems.forEach((item) => {
          item.roles?.forEach((r) => roles.add(r));
          item.products?.forEach((p) => products.add(p));
          item.subjects?.forEach((s) => subjects.add(s));
          if (item.level) levels.add(item.level);
          if (item.type) types.add(item.type);
        });

        setModules(allItems);
        setFilters({
          roles: ["All", ...Array.from(roles)],
          products: ["All", ...Array.from(products)],
          levels: ["All", ...Array.from(levels)],
          subjects: ["All", ...Array.from(subjects)],
          types: ["All", ...Array.from(types)]
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Catalog fetch error:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered: Module[] = modules;
    const { role, product, level, subject, type } = selectedFilters;

    if (role !== "All") filtered = filtered.filter((mod) => mod.roles?.includes(role));
    if (product !== "All") filtered = filtered.filter((mod) => mod.products?.includes(product));
    if (level !== "All") filtered = filtered.filter((mod) => mod.level?.toLowerCase() === level.toLowerCase());
    if (subject !== "All") filtered = filtered.filter((mod) => mod.subjects?.includes(subject));
    if (type !== "All") filtered = filtered.filter((mod) => mod.type?.toLowerCase() === type.toLowerCase());

    if (searchQuery.trim()) {
      filtered = filtered.filter((mod) =>
        mod.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredModules(filtered);
    setVisibleCount(20);
  }, [selectedFilters, modules, searchQuery]);

  const handleLoadMore = () => {
    setVisibleCount((prev: number) => prev + 20);
  };

  const handleFilterChange = (key: keyof SelectedFilters, value: string) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const displayedModules = filteredModules.slice(0, visibleCount);

  return (
    <div className="container py-4">
      <h1 className="mb-4 fw-bold">Microsoft Learn Modules</h1>
      <div className="card mb-4">
        <div className="card-body">
          <form className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label">Search</label>
              <input
                type="text"
                className="form-control"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title"
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">Role</label>
              <select className="form-select" value={selectedFilters.role} onChange={(e) => handleFilterChange("role", e.target.value)}>
                {filters.roles.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">Product</label>
              <select className="form-select" value={selectedFilters.product} onChange={(e) => handleFilterChange("product", e.target.value)}>
                {filters.products.map((product) => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">Level</label>
              <select className="form-select" value={selectedFilters.level} onChange={(e) => handleFilterChange("level", e.target.value)}>
                {filters.levels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">Subject</label>
              <select className="form-select" value={selectedFilters.subject} onChange={(e) => handleFilterChange("subject", e.target.value)}>
                {filters.subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            <div className="col-md-1">
              <label className="form-label">Type</label>
              <select className="form-select" value={selectedFilters.type} onChange={(e) => handleFilterChange("type", e.target.value)}>
                {filters.types.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </form>
        </div>
      </div>
      {loading ? (
        <p>Loading modules...</p>
      ) : (
        <>
          <div className="row g-4">
            {displayedModules.map((module) => (
              <div key={module.uid} className="col-xl-4 col-md-6 d-flex">
                <div className="card flex-fill d-flex flex-column">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-semibold mb-2 text-primary">
                      {module.title}
                    </h5>
                    <p className="mb-2">
                      <span className="me-2">
                        Level: <strong>{(module.levels && module.levels[0]) ?? "N/A"}</strong>
                      </span>
                      <span>
                        Duration:{" "}
                        <strong>{module.durationInMinutes ?? module.duration_in_minutes ?? "N/A"} mins</strong>
                      </span>
                    </p>

                    {/* Pushes button to bottom */}
                    <div className="mt-auto">
                      <button
                        className="btn btn-secondary w-100"
                        onClick={() =>
                          navigate("/main/course-details", { state: { module } })
                        }
                      >
                        View Details & Start Learning ➜
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {visibleCount < filteredModules.length && (
            <div className="text-center mt-4">
              <button onClick={handleLoadMore} className="btn btn-secondary px-4 py-2 fw-semibold">
                Load More
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MicrosoftCourses;