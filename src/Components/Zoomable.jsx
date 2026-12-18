import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

export default function Zoomable() {
  return (
    <div className="border rounded-lg overflow-hidden w-full h-96">
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Optional Control Buttons */}
            <div className="flex gap-2 p-2 bg-gray-100 border-b">
              <button onClick={() => zoomIn()} className="px-2 py-1 bg-white border rounded">+</button>
              <button onClick={() => zoomOut()} className="px-2 py-1 bg-white border rounded">-</button>
              <button onClick={() => resetTransform()} className="px-2 py-1 bg-white border rounded">Reset</button>
            </div>

            {/* Everything inside TransformComponent becomes zoomable & pannable */}
            <TransformComponent wrapperClass="!w-full !h-full">
              <div className="p-6 bg-blue-50">
                <h2 className="text-xl font-bold">Your Specific Component</h2>
                <p>Scroll with your mouse wheel or pinch to zoom into this area.</p>
              </div>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}