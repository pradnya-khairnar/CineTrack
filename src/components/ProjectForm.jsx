import { useFormik, FormikProvider, FieldArray } from "formik";
import * as Yup from "yup";

// 2. Define Yup Validation Schema with Conditionals
const validationSchema = Yup.object({
  projectName: Yup.string()
    .min(3, "Must be at least 3 characters")
    .required("Project name is required"),

  projectType: Yup.string()
    .oneOf(["standard", "enterprise"])
    .required("Required"),

  // Conditional validation: Required ONLY if projectType is 'enterprise'
  enterpriseTier: Yup.string().when("projectType", {
    is: "enterprise",
    then: (schema) =>
      schema.required("Enterprise tier is required for enterprise projects"),
    otherwise: (schema) => schema.notRequired(),
  }),

  includeSla: Yup.boolean(),

  // Dynamic Array Validation
  teamMembers: Yup.array()
    .of(
      Yup.object({
        name: Yup.string().required("Member name is required"),
        role: Yup.string().required("Role is required"),
      }),
    )
    .min(1, "Add at least one team member"),
});

const InitialValues = {
  projectName: "",
  projectType: "standard",
  enterpriseTier: undefined,
  includeSla: false,
  teamMembers: [{ name: "", role: "" }],
};

export const ProjectForm = () => {
  const formik = useFormik({
    initialValues: InitialValues,
    validationSchema,
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
    },
  });

  const { values, errors, touched, handleChange, handleSubmit, setFieldValue } =
    formik;

  return (
    <FormikProvider value={formik}>
      <form
        onSubmit={handleSubmit}
        className="p-6 mt-6 max-w-xl mx-auto space-y-6 bg-white shadow-md rounded-lg"
      >
        <h2 className="text-2xl font-bold text-gray-800">
          Project Configuration Form
        </h2>

        {/* --- Field 1: Project Name --- */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Project Name
          </label>
          <input
            type="text"
            name="projectName"
            value={values.projectName}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm"
          />
          {errors.projectName && touched.projectName && (
            <div className="text-red-500 text-sm mt-1">
              {errors.projectName}
            </div>
          )}
        </div>

        {/* --- Field 2: Dropdown 1 (Triggers Condition) --- */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Project Type
          </label>
          <select
            name="projectType"
            value={values.projectType}
            onChange={(e) => {
              handleChange(e);
              // Reset conditional fields when type changes
              if (e.target.value === "standard") {
                setFieldValue("enterpriseTier", "");
                setFieldValue("includeSla", false);
              }
            }}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm"
          >
            <option value="standard">Standard</option>
            <option value="enterprise">Enterprise</option>
          </select>
        </div>

        {/* --- CONDITIONAL FIELD: Dropdown 2 (Shown if projectType === 'enterprise') --- */}
        {values.projectType === "enterprise" && (
          <div className="p-4 bg-gray-50 border border-indigo-100 rounded-md space-y-2">
            <label className="block text-sm font-medium text-indigo-900">
              Enterprise Tier <span className="text-red-500">*</span>
            </label>
            <select
              name="enterpriseTier"
              value={values.enterpriseTier || ""}
              onChange={handleChange}
              className="block w-full rounded-md border border-gray-300 p-2 shadow-sm"
            >
              <option value="">Select Tier</option>
              <option value="tier-1">Tier 1 (Max Support)</option>
              <option value="tier-2">Tier 2 (Standard Enterprise)</option>
              <option value="tier-3">Tier 3 (Basic Enterprise)</option>
            </select>
            {errors.enterpriseTier && touched.enterpriseTier && (
              <div className="text-red-500 text-sm mt-1">
                {errors.enterpriseTier}
              </div>
            )}

            {/* Conditional Checkbox */}
            <div className="flex items-center mt-3">
              <input
                type="checkbox"
                name="includeSla"
                checked={values.includeSla}
                onChange={handleChange}
                className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-900">
                Include Dedicated 24/7 Support SLA
              </label>
            </div>
          </div>
        )}

        {/* --- DYNAMIC FIELD ARRAY: Add/Remove Members --- */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Team Members
          </label>
          <FieldArray name="teamMembers">
            {({ push, remove, insert }) => (
              <div className="space-y-3">
                {values.teamMembers.map((_, index) => (
                  <div
                    key={index}
                    className="flex gap-2 items-start bg-gray-50 p-3 rounded-md"
                  >
                    <div className="flex-1">
                      <input
                        placeholder="Member Name"
                        name={`teamMembers[${index}].name`}
                        value={values.teamMembers[index].name}
                        onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 p-2 text-sm"
                      />
                    </div>
                    <div className="flex-1">
                      <input
                        placeholder="Role (e.g. Developer)"
                        name={`teamMembers[${index}].role`}
                        value={values.teamMembers[index].role}
                        onChange={handleChange}
                        className="block w-full rounded-md border border-gray-300 p-2 text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      disabled={values.teamMembers.length === 1}
                      className="px-3 py-2 bg-red-100 text-red-600 rounded-md text-sm hover:bg-red-200 disabled:opacity-50"
                    >
                      X
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => push({ name: "", role: "" })}
                  className="mt-2 text-sm text-indigo-600 font-medium hover:text-indigo-800"
                >
                  + Add Team Member
                </button>
              </div>
            )}
          </FieldArray>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-2 rounded-md font-medium hover:bg-indigo-700 transition"
        >
          Submit Form
        </button>
      </form>
    </FormikProvider>
  );
};
