export function getVendorId(user){
  // mock: use username; when we connect backend this will be the user._id
  return user?.username || "unknownVendor";
}
