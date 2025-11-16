import { Navbar } from "@/features/layout";
import { ProductTable } from "./features/product/components/product-table";

function App() {
  return (
    <div className="container mx-auto px-4">
      <Navbar />
      <ProductTable />
    </div>
  );
}

export default App;
