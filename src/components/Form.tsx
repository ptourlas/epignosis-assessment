import { useCallback, useEffect, type SyntheticEvent } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
// import { updatedDiff } from "deep-object-diff";
import { useForm } from "react-hook-form";
import * as yup from "yup";

import { extractFormValues } from "../utils/extractFormValues";
import { flex, stack } from "../../styled-system/patterns";
import { reportAppError } from "../error/reportAppError";
import { useUsersQuery } from "../utils/useUsersQuery";
import { css, cva } from "../../styled-system/css";
import { updateUser } from "../api/client";
import { useStore } from "../store";

import type { FormInputs } from "../types";
import type { SubmitHandler } from "react-hook-form";

const schema = yup.object({
  name: yup.string().required("Name is required!"),
  email: yup.string(),
  phone: yup.string().required("Phone is required!"),
  address: yup.string(),
  company: yup.string(),
});

const defaultFormValues = {
  name: "",
  email: "",
  phone: "",
  address: "",
  company: "",
};

export default function Form() {
  const { selectedUser, deselect } = useStore();
  const { refreshUsers } = useUsersQuery();

  const {
    reset,
    register,
    setValue,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: defaultFormValues,
  });

  useEffect(() => {
    if (selectedUser) {
      const keyVals = extractFormValues(selectedUser);
      keyVals.forEach(([key, value]) => setValue(key, value));
    }
  }, [selectedUser, setValue]);

  const cleanupForm = useCallback(
    (e?: SyntheticEvent) => {
      e?.preventDefault();
      deselect();
      reset(defaultFormValues, { keepDirty: false });
    },
    [deselect, reset]
  );

  const onSubmit: SubmitHandler<FormInputs> = (data) => {
    if (!selectedUser)
      reportAppError(new Error("Form submitted without selected user!"));

    /* IN CASE WE WANT TO SUBMIT ONLY THE DIFFED RESULT:

      const formUpdates: FormInputs = updatedDiff(selectedUser ?? {}, data);
      updateUser(selectedUser?.id ?? "", formUpdates);

    */
    updateUser(selectedUser?.id ?? "", data).then(() => {
      refreshUsers();
      cleanupForm();
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={form}>
        <label htmlFor="name" className={label}>
          Name
        </label>
        <input
          aria-label="name"
          type="text"
          className={input}
          placeholder="Enter Name"
          {...register("name")}
        />
        {errors.name?.message}

        {/* Email */}
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input
          type="email"
          aria-label="email"
          className={input}
          placeholder="Enter Email"
          {...register("email")}
        />
        {errors.email?.message}

        {/* Phone */}
        <label htmlFor="phone" className={label}>
          Phone
        </label>
        <input
          type="tel"
          aria-label="phone"
          className={input}
          placeholder="Enter Phone"
          {...register("phone")}
        />
        {errors.phone?.message}

        <label htmlFor="address" className={label}>
          Address
        </label>
        <input
          type="text"
          aria-label="address"
          className={input}
          placeholder="Enter Address"
          {...register("address", { required: true })}
        />
        {errors.address?.message}

        <label htmlFor="company" className={label}>
          Company
        </label>
        <input
          type="text"
          aria-label="company"
          className={input}
          placeholder="Enter Company"
          {...register("company", { required: true })}
        />
        {errors.company?.message}

        <div className={formActions}>
          {isDirty && (
            <button
              className={button({ visual: "secondary" })}
              onClick={cleanupForm}
            >
              Cancel
            </button>
          )}

          <button
            disabled={!isDirty}
            className={button({ visual: isDirty ? "primary" : "disabled" })}
            type="submit"
          >
            Save
          </button>
        </div>
      </div>
    </form>
  );
}

const form = flex({
  gap: 2,
  marginTop: 5,
  width: "100%",
  paddingInline: 2,
  direction: "column",
  justifyContent: "center",
});

const formActions = stack({
  gap: "2",
  direction: "row",
  justifyContent: "end",
});

const label = css({
  color: "gray",
  marginBottom: "-1",
});

const input = css({
  borderColor: "gray.200",
  borderWidth: "1px",
  padding: "2",
  _focus: { borderColor: "blue.400", focusRing: "none" },
});

const button = cva({
  base: {
    borderRadius: "sm",
    w: "20",
    h: "10",
  },

  variants: {
    visual: {
      primary: { backgroundColor: "#1b68b3", color: "white" },
      disabled: { backgroundColor: "#1b68b3", color: "white", opacity: 0.3 },
      secondary: { backgroundColor: "#f7f7f7", color: "black" },
    },
  },
});
