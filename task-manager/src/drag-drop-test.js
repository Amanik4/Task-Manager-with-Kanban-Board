// Simple drag and drop test
const dragDropTest = () => {
  // Test if drag and drop APIs are available
  const hasDragDrop = 'draggable' in document.createElement('div');
  const hasDataTransfer = 'DataTransfer' in window;
  
  console.log('Drag and Drop API support:');
  console.log('- Draggable attribute:', hasDragDrop);
  console.log('- DataTransfer API:', hasDataTransfer);
  
  return hasDragDrop && hasDataTransfer;
};

// Run the test
const dragDropSupported = dragDropTest();
console.log('Drag and Drop supported:', dragDropSupported);

export default dragDropTest;