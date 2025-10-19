const CLOUDINARY = {
  cloudName: "dpyzjwmiw", // tu cloud name exacto
  uploadPreset: "unsigned_preset", // tu preset público exacto
};

 const uploadImage = (image: any) => {
  const data = new FormData();
  data.append("file", {
    uri: image.uri,
  type: "image/jpeg",
  name: "avatar.jpg",
} as any);
data.append("upload_preset", CLOUDINARY.uploadPreset);
}