"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import "./ContactForm.scss";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";

interface ContactFormValues {
  name: string;
  email: string;
  header: string;
  message: string;
}

export default function ContactForm() {
  const initialFormValues: ContactFormValues = {
    name: "",
    email: "",
    header: "",
    message: "",
  };
  return (
    <Formik
      initialValues={initialFormValues}
      validationSchema={Yup.object({
        name: Yup.string().required("Họ tên không được để trống"),
        email: Yup.string()
          .email("Email không hợp lệ")
          .required("Email không được để trống"),
        message: Yup.string()
          .required("Nội dung không được để trống")
          .min(20, "Nội dung cần dài hơn 20 ký tự"),
      })}
      onSubmit={values => {
        console.log(values);
      }}
      validateOnBlur>
      {({ errors, touched, setFieldTouched }) => (
        <Form className="mt-8" autoComplete="off">
          <section className="grid grid-cols-2 gap-x-4">
            <div className="flex flex-col">
              <Field
                type="text"
                name="name"
                placeholder="Họ tên"
                className={cn(
                  "field",
                  errors.name && touched.name && "border-red-600"
                )}
                onFocus={() => {
                  setFieldTouched("name", false);
                }}
              />
              {errors.name && touched.name && (
                <div className="flex gap-3 items-center mt-2 px-2">
                  <FontAwesomeIcon
                    icon={faCircleExclamation}
                    size="sm"
                    className="text-red-600"
                  />
                  <p className="error">{errors.name}</p>
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <Field
                type="email"
                name="email"
                placeholder="Email"
                className={cn(
                  "field",
                  errors.email && touched.email && "border-red-600"
                )}
                onFocus={() => {
                  setFieldTouched("email", false);
                }}
              />
              {errors.email && touched.email && (
                <div className="flex gap-3 items-center mt-2 px-2">
                  <FontAwesomeIcon
                    icon={faCircleExclamation}
                    size="sm"
                    className="text-red-600"
                  />
                  <p className="error">{errors.email}</p>
                </div>
              )}
            </div>
            <Field
              type="text"
              name="header"
              placeholder="Tiêu đề"
              className="field rounded-2xl col-span-2 mt-4"
            />
            <div className="flex flex-col col-span-2">
              <Field
                type="text"
                name="message"
                as="textarea"
                className={cn(
                  "content-field",
                  errors.message && touched.message && "border-red-600"
                )}
                placeholder="Bạn muốn nhắn gửi gì tới GDSC-HUST?"
                onFocus={() => {
                  setFieldTouched("message", false);
                }}
              />
              {errors.message && touched.message && (
                <div className="flex gap-3 items-center mt-2 px-2">
                  <FontAwesomeIcon
                    icon={faCircleExclamation}
                    size="sm"
                    className="text-red-600"
                  />
                  <p className="error">{errors.message}</p>
                </div>
              )}
            </div>
          </section>
          <Button type="submit" className="form-button">
            <FontAwesomeIcon icon={faArrowRight} className="mr-3" />
            Gửi
          </Button>
        </Form>
      )}
    </Formik>
  );
}
