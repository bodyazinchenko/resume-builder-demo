import { useForm, useFieldArray } from "react-hook-form";
import type { ResumeData } from "../types";

type ResumeFormProps = {
  onSubmit: (data: ResumeData) => Promise<void>;
};

export default function ResumeForm({ onSubmit }: ResumeFormProps) {
  const { register, control, handleSubmit, reset } = useForm<ResumeData>({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      summary: "",
      education: [],
      experience: [],
      skills: [],
    },
  });

  const {
    fields: educationFields,
    append: educationAppend,
    remove: educationRemove,
  } = useFieldArray({ control, name: "education", keyName: "key" });
  const {
    fields: experienceFields,
    append: experienceAppend,
    remove: experienceRemove,
  } = useFieldArray({ control, name: "experience", keyName: "key" });
  const {
    fields: skillFields,
    append: skillAppend,
    remove: skillRemove,
  } = useFieldArray({ control, name: "skills", keyName: "key" });

  const submit = (data: ResumeData) => {
    console.log("Resume form data:", data);
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="max-w-3xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">Basic Info</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">First name</label>
          <input
            className="w-full border rounded px-3 py-2"
            required
            {...register("firstName")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Last name</label>
          <input
            className="w-full border rounded px-3 py-2"
            required
            {...register("lastName")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            required
            className="w-full border rounded px-3 py-2"
            {...register("email")}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            type="tel"
            className="w-full border rounded px-3 py-2"
            {...register("phone")}
          />
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-2">Summary</h2>
      <textarea
        required
        className="w-full border rounded px-3 py-2"
        {...register("summary")}
        rows={4}
      />

      <h2 className="text-xl font-semibold mt-6 mb-2">Education</h2>
      <div className="space-y-4">
        {educationFields.map((field, idx) => (
          <div key={field.id || field.key} className="border rounded p-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">School</label>
                <input
                  className="w-full border rounded px-2 py-1"
                  {...register(`education.${idx}.school`)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Degree</label>
                <input
                  className="w-full border rounded px-2 py-1"
                  {...register(`education.${idx}.degree`)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Field</label>
                <input
                  className="w-full border rounded px-2 py-1"
                  {...register(`education.${idx}.field`)}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-3">
              <div>
                <label className="block text-sm font-medium mb-1">Start</label>
                <input
                  type="date"
                  className="border rounded px-2 py-1"
                  {...register(`education.${idx}.start`)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">End</label>
                <input
                  type="date"
                  className="border rounded px-2 py-1"
                  {...register(`education.${idx}.end`)}
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => educationRemove(idx)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
        <div>
          <button
            type="button"
            onClick={() =>
              educationAppend({
                id: Date.now() + "-ed-" + Math.random(),
                school: "",
                degree: "",
                field: "",
                start: "",
                end: "",
              })
            }
            className="text-sm text-blue-600 hover:underline"
          >
            + Add Education
          </button>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-2">Work Experience</h2>
      <div className="space-y-4">
        {experienceFields.map((field, idx) => (
          <div key={field.id || field.key} className="border rounded p-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Company
                </label>
                <input
                  className="w-full border rounded px-2 py-1"
                  {...register(`experience.${idx}.company`)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  className="w-full border rounded px-2 py-1"
                  {...register(`experience.${idx}.title`)}
                />
              </div>
              <div className="flex flex-col">
                <label className="block text-sm font-medium mb-1">
                  From - To
                </label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    className="border rounded px-2 py-1"
                    {...register(`experience.${idx}.start`)}
                  />
                  <input
                    type="date"
                    className="border rounded px-2 py-1"
                    {...register(`experience.${idx}.end`)}
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                className="w-full border rounded px-2 py-1"
                {...register(`experience.${idx}.description`)}
                rows={3}
              />
            </div>
            <div className="mt-2">
              <button
                type="button"
                onClick={() => experienceRemove(idx)}
                className="text-sm text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <div>
          <button
            type="button"
            onClick={() =>
              experienceAppend({
                id: Date.now() + "-ex-" + Math.random(),
                company: "",
                title: "",
                start: "",
                end: "",
                description: "",
              })
            }
            className="text-sm text-blue-600 hover:underline"
          >
            + Add Experience
          </button>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-6 mb-2">Skills</h2>
      <div className="space-y-2">
        {skillFields.map((field, idx) => (
          <div key={field.id || field.key} className="flex gap-2 items-center">
            <input
              className="flex-1 border rounded px-2 py-1"
              {...register(`skills.${idx}.name`)}
              placeholder="e.g., JavaScript"
            />
            <button
              type="button"
              onClick={() => skillRemove(idx)}
              className="text-sm text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
        <div>
          <button
            type="button"
            onClick={() =>
              skillAppend({ id: Date.now() + "-sk-" + Math.random(), name: "" })
            }
            className="text-sm text-blue-600 hover:underline"
          >
            + Add Skill
          </button>
        </div>
      </div>

      <div className="flex gap-3 mt-6">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Generate PDF
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="border px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
