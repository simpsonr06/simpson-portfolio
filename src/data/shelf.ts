import type { ShelfItem } from "@/lib/types";

export const shelfItems: ShelfItem[] = [
  {
    id: "paper-attention",
    title: "Attention Is All You Need",
    creator: "Vaswani et al. (arXiv:1706.03762)",
    category: "Research Papers",
    note: "Indexed and evaluated as a core benchmark paper in The Relay RAG retrieval matrix.",
    url: "https://arxiv.org/abs/1706.03762",
  },
  {
    id: "paper-moshi",
    title: "Moshi: A Speech-Text Foundation Model for Real-Time Dialogue",
    creator: "Défossez et al. (arXiv:2410.00037)",
    category: "Research Papers",
    note: "Reference architecture for low-latency full-duplex Voice AI dialogue constraints.",
    url: "https://arxiv.org/abs/2410.00037",
  },
  {
    id: "paper-dynamic-chunking",
    title: "Dynamic Chunking for End-to-End Hierarchical Sequence Modeling",
    creator: "Yu et al. (arXiv:2507.07955)",
    category: "Research Papers",
    note: "Studied alongside token-bounded chunking strategies in retrieval benchmarks.",
    url: "https://arxiv.org/abs/2507.07955",
  },
  {
    id: "tool-fastapi",
    title: "FastAPI",
    creator: "Sebastián Ramírez",
    category: "Tools",
    note: "Primary Python API framework across Blue Force, ThreatAtlas, URL Risk Analyzer, and IVF Insight.",
    url: "https://fastapi.tiangolo.com/",
  },
  {
    id: "tool-pytest",
    title: "Pytest",
    creator: "Pytest Dev Team",
    category: "Tools",
    note: "Core verification harness for automated security, retrieval, and statistical integrity suites.",
    url: "https://docs.pytest.org/",
  },
  {
    id: "tool-react-flow",
    title: "React Flow (@xyflow/react)",
    creator: "xyflow",
    category: "Tools",
    note: "Used to render interactive exposure graphs and attack-path topologies in Blue Force.",
    url: "https://reactflow.dev/",
  },
  {
    id: "dataset-ivf-mendeley",
    title: "Comprehensive Dataset Profile of IVF Clinical & Embryological Data",
    creator: "Maghdid, Rashid & Askar (2026) · CC BY 4.0",
    category: "Open-Source & Datasets",
    note: "Authoritative 5,000-cycle clinical cohort audited in the IVF Insight study.",
    url: "https://doi.org/10.17632/hd8yy6gzc5.1",
  },
];

