import type { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";
import { flex, stack } from "../../styled-system/patterns";
import { css, cva } from "../../styled-system/css";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useStore } from "../store";
import { useCallback, type SyntheticEvent } from "react";

const schema = yup.object({
  name: yup.string().required(),
  email: yup.string().email(),
  phone: yup.number().required(),
  address: yup.string(),
  company: yup.string(),
});

type Inputs = {
  name: string;
  email?: string;
  phone: number;
  address?: string;
  company?: string;
};

export default function Form() {
  const { deselect } = useStore();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onClick = useCallback(
    (e: SyntheticEvent) => {
      e.preventDefault();
      deselect();
      reset();
    },
    [deselect, reset]
  );

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={form}>
        <label htmlFor="name" className={label}>
          Name
        </label>
        <input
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
          className={input}
          placeholder="Enter Company"
          {...register("company", { required: true })}
        />
        {errors.company?.message}

        <div className={formActions}>
          <button className={button({ visual: "secondary" })} onClick={onClick}>
            Cancel
          </button>
          <button className={button({ visual: "primary" })} type="submit">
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
      secondary: { backgroundColor: "#f7f7f7", color: "black" },
    },
  },
});
