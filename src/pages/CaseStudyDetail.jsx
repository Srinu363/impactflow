// src/pages/CaseStudyDetail.jsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Card from '../components/common/Card';

export default function CaseStudyDetail() {
  const { id } = useParams();
  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold mb-4">Case Study {id}</h1>
      <Card className="p-6">
        <p>Details for case study {id}.</p>
        <Link to="/case-studies" className="text-primary hover:underline mt-4 inline-block">Back to case studies</Link>
      </Card>
    </div>
  );
}
