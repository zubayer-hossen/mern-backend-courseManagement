import Course from "../models/Course.js";

export const createCourse = async (req, res) => {
  const course = await Course.create({
    ...req.body,
    user: req.user._id,
  });

  res.status(201).json(course);
};

export const getCourses = async (req, res) => {
  const courses = await Course.find();

  res.json(courses);
};

export const getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({
      message: "Course not found",
    });
  }

  res.json(course);
};

export const updateCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({
      message: "Course not found",
    });
  }

  Object.assign(course, req.body);

  await course.save();

  res.json(course);
};

export const deleteCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({
      message: "Course not found",
    });
  }

  await course.deleteOne();

  res.json({
    message: "Course deleted",
  });
};