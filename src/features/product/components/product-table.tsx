import { Button } from "@/shared/components/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/components/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/table";
import type { ProductList } from "../types/product";

const initialData: ProductList = [
  {
    id: "1",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Bluetooth Speaker",
    category: "Audio",
    price: 1890,
    status: "In Stock",
  },
  {
    id: "2",
    updatedAt: "2025-11-15 11:12:55",
    productName: "USB-C Dock",
    category: "Display",
    price: 990,
    status: "Out of Stock",
  },
  {
    id: "3",
    updatedAt: "2025-11-15 11:12:55",
    productName: 'Monitor 34"',
    category: "Accessory",
    price: 15888,
    status: "Out of Stock",
  },
  {
    id: "4",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Wireless Headphones",
    category: "Audio",
    price: 2398,
    status: "In Stock",
  },
  {
    id: "5",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Mechanical Keyboard",
    category: "Keyboard",
    price: 4325,
    status: "In Stock",
  },
  {
    id: "6",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Gaming Mouse RGB",
    category: "Mouse",
    price: 1290,
    status: "In Stock",
  },
  {
    id: "7",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Webcam 1080p",
    category: "Camera",
    price: 1150,
    status: "In Stock",
  },
  {
    id: "8",
    updatedAt: "2025-11-15 11:12:55",
    productName: "External SSD 1TB",
    category: "Storage",
    price: 3790,
    status: "Out of Stock",
  },
  {
    id: "9",
    updatedAt: "2025-11-15 11:12:55",
    productName: "USB-C Hub 8-in-1",
    category: "Accessory",
    price: 1590,
    status: "In Stock",
  },
  {
    id: "10",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Wi-Fi Router AX5400",
    category: "Network",
    price: 4990,
    status: "In Stock",
  },
  {
    id: "11",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Laptop Stand Aluminum",
    category: "Accessory",
    price: 890,
    status: "In Stock",
  },
  {
    id: "12",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Smartwatch Charger",
    category: "Accessory",
    price: 520,
    status: "In Stock",
  },
  {
    id: "13",
    updatedAt: "2025-11-15 11:12:55",
    productName: "65W GaN Charger",
    category: "Power",
    price: 1190,
    status: "Out of Stock",
  },
  {
    id: "14",
    updatedAt: "2025-11-15 11:12:55",
    productName: "Noise Cancelling Mic",
    category: "Audio",
    price: 2950,
    status: "In Stock",
  },
  {
    id: "15",
    updatedAt: "2025-11-15 11:12:55",
    productName: '27" 4K Monitor',
    category: "Display",
    price: 9890,
    status: "In Stock",
  },
];

export function ProductTable() {
  return (
    <div className="flex flex-col gap-2.5">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No</TableHead>
            <TableHead>Updated datetime</TableHead>
            <TableHead>Product Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-[100px] text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {initialData.map((item, index) => (
            <TableRow key={item.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{item.updatedAt}</TableCell>
              <TableCell>{item.productName}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{item.price}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell align="right" className="flex gap-2 justify-end">
                <Button variant="outline" size="sm">
                  Edit
                </Button>
                <Button variant="destructive" size="sm">
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Pagination className="">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
