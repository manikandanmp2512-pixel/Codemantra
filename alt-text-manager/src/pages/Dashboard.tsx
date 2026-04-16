import Header from "../components/Header";
import Filters from "../components/Filters";
import ImageTable from "../components/ImageTable";
import PaginationBar from "../components/PaginationBar";

export default function Dashboard() {
  return (
    <>
      <Header />
      <Filters />
      <ImageTable />
      <PaginationBar />
    </>
  );
}