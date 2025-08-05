import React, { useEffect, useState } from 'react';
import { BuilderComponent, builder } from '@builder.io/react';

// Initialize Builder with your API key
const API_KEY = import.meta.env.VITE_BUILDER_API_KEY || '2c553a9d8cf24e6eae81a4a63962c5a4';
builder.init(API_KEY);

export default function ExportedDesign() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch your specific design from Builder.io
    const fetchContent = async () => {
      try {
        // Try to get content for current URL first
        let content = await builder.get('page', {
          url: window.location.pathname,
          cachebust: true,
          includeRefs: true
        }).promise();

        // If no content found, try to get any page from your project
        if (!content) {
          content = await builder.get('page', {
            limit: 1,
            cachebust: true,
            includeRefs: true
          }).promise();
        }

        // If still no content, try fetching all content to see what's available
        if (!content) {
          const allContent = await builder.getAll('page', {
            limit: 10,
            cachebust: true
          });
          console.log('Available Builder.io content:', allContent);
          if (allContent && allContent.length > 0) {
            content = allContent[0];
          }
        }

        setContent(content);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching Builder content:', err);
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-white text-xl">Loading your design...</div>
      </div>
    );
  }

  return (
    <BuilderComponent
      model="page"
      content={content}
      options={{
        includeRefs: true
      }}
    />
  );
}
