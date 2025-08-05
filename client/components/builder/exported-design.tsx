import React from 'react';
import { builder, BuilderComponent } from '@builder.io/react';

// Initialize Builder with your project
builder.init('359e5f7526ba4dc6bdbe0614863f8039');

export default function ExportedDesign() {
  return (
    <BuilderComponent 
      model="page" 
      apiKey="2c553a9d8cf24e6eae81a4a63962c5a4"
    />
  );
}
