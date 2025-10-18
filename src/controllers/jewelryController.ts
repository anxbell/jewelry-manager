import { Request, Response, NextFunction } from "express";
import { Jewelry } from "../models/jewelry";
import { jewelryList } from "../data/jewelryData";
import { countInStock } from "../utils/recursion";

/**
 * Get all jewelry pieces
 */
export const getAllJewelry = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("Fetching all jewelry pieces...");
    res.status(200).json(jewelryList);
  } catch (err) {
    next(err);
  }
};

/**
 * Get a jewelry piece by ID
 */
export const getJewelryById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Extract jewelry ID from request parameters
    const id = parseInt(req.params.id);
    // Validate the ID
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid jewelry ID format" });
    }
    // Find the jewelry piece by ID
    const jewelry = jewelryList.find(j => j.id === id);
    if (!jewelry) return res.status(404).json({ message: "Jewelry not found" });
    // return the found jewelry piece
    res.status(200).json(jewelry);
  } catch (err) {
    next(err);
  }
};

/**
 * Add a new jewelry piece
 */
export const createJewelry = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // extract jewelry details from request body
    const { name, description, material, price, inStock } = req.body;
  //validate required fields
    if (!name || !description || !material || !price) {
      return res.status(400).json({ message: "Missing required fields" });
    }
    // create new jewelry piece
    const newJewelry = new Jewelry(
      // jewelryList.length + 1, 
      jewelryList.length > 0 ? Math.max(...jewelryList.map(j => j.id)) + 1 : 1,
      name,
      description,
      material,
      price,
      inStock ?? true
    );
    // add to jewelry list
    jewelryList.push(newJewelry);
    res.status(201).json(newJewelry);
  } catch (err) {
    next(err);
  }
};

/**
 * Update an existing jewelry piece | 200 ok or 204 no content
 */
export const updateJewelry = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid jewelry ID format" });
    }
    // Find the jewelry piece by ID
    const jewelry = jewelryList.find(j => j.id === id);
    if (!jewelry) return res.status(404).json({ message: "Jewelry not found" });
    // update jewelry details
    Object.assign(jewelry, req.body);
    res.status(200).json(jewelry);
  } catch (err) {
    next(err);
  }
};

/**
 * Delete a jewelry piece
 */
export const deleteJewelry = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid jewelry ID format" });
    }
    //find the jewelry piece by ID
    const index = jewelryList.findIndex(j => j.id === id);
    if (index === -1) return res.status(404).json({ message: "Jewelry not found" });

    jewelryList.splice(index, 1);
    res.status(200).json({ message: "Jewelry deleted successfully" });
  } catch (err) {
    next(err);
  }
};

/**
 * Get count of jewelry pieces in stock w/ recursion
 */
export const getCountInStock = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // recursive function to count jewelry pieces in stock
    const count = countInStock(jewelryList);
    res.status(200).json({ inStockCount: count });
  } catch (err) {
    next(err);
  }
};
