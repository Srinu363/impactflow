// src/pages/Journal.jsx
import React from 'react';
import Card from '../components/common/Card';

export default function Journal() {
  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold mb-4">Journal</h1>
      <Card className="p-6">
        <p>Blog, posts and updates go here.</p>
      </Card>
    </div>
  );
}
