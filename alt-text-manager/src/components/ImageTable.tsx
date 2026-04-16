import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../app/store";
import { getImages } from "../`/images/imageSlice";
import ImageRow from "./ImageRow";

export default function ImageTable() {
  const dispatch = useDispatch<any>();
  const { images } = useSelector((state: RootState) => state.images);

  useEffect(() => {
    dispatch(getImages());
  }, [dispatch]);

  return (
    <div>
      {images.map((img) => (
        <ImageRow key={img.id} image={img} />
      ))}
    </div>
  );
}