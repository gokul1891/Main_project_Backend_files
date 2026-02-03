import Staff from "../models/Staff.js";

export const createStaff = async (req, res) => {
  const staff = await Staff.create(req.body);
  res.json(staff);
};
export const getAllStaff = async (req, res) => {
  res.json(await Staff.find());
};
export const updateStaff = async (req, res) => {
  res.json(await Staff.findByIdAndUpdate(req.params.id, req.body));
};
export const deleteStaff = async (req, res) => {
  await Staff.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
