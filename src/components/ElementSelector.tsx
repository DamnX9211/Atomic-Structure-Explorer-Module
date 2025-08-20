import React from 'react';
import { Element } from './AtomicStructure';
import { Card, CardContent } from './ui/card';

interface ElementSelectorProps {
  elements: Element[];
  selectedElement: Element;
  onElementSelect: (element: Element) => void;
}

export const ElementSelector = ({ elements, selectedElement, onElementSelect }: ElementSelectorProps) => {
  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="text-lg font-semibold mb-4 text-primary">Select an Element</h3>
        <div className="space-y-2">
          {elements.map((element) => (
            <button
              key={element.symbol}
              onClick={() => onElementSelect(element)}
              className={`element-button w-full text-left ${
                selectedElement.symbol === element.symbol ? 'active' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2`}
                    style={{
                      borderColor: `hsl(var(--${element.color}))`,
                      backgroundColor: `hsl(var(--${element.color}) / 0.1)`,
                      color: `hsl(var(--${element.color}))`
                    }}
                  >
                    {element.symbol}
                  </div>
                  <div>
                    <div className="font-medium">{element.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Atomic #{element.atomicNumber}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {element.electrons}e⁻
                </div>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};