"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import axios from "axios";
import "./ContactForm.scss";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleCheck,
  faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

export interface ContactFormValues {
  name: string;
  email: string;
  header: string;
  message: string;
}

export default function ContactForm() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const initialFormValues: ContactFormValues = {
    name: "",
    email: "",
    header: "",
    message: "",
  };
  return (
    <>
      <Formik
        initialValues={initialFormValues}
        validationSchema={Yup.object({
          name: Yup.string().required("Họ tên không được để trống"),
          email: Yup.string()
            .email("Email không hợp lệ")
            .required("Email không được để trống"),
          message: Yup.string()
            .required("Nội dung không được để trống")
            .min(20, "Nội dung cần dài hơn 20 ký tự")
            .max(3000, "Nội dung không được vượt quá 3000 ký tự"),
        })}
        onSubmit={async (values, formikBag) => {
          if (error) {
            setError(false);
          }
          await axios.post("/api/send", values).then(res => {
            if (!res.data.error_state) {
              formikBag.resetForm();
              setOpen(true);
            } else {
              console.log(res.data);
            }
            setError(res.data.error_state);
          });
          formikBag.setSubmitting(false);
        }}
        validateOnBlur>
        {({ errors, touched, setFieldTouched, isSubmitting }) => (
          <Form className="mt-8 flex flex-col" autoComplete="off">
            <section className="grid lg:grid-cols-2 gap-x-4">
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
              <div className="flex flex-col max-lg:mt-4">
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
                className="field rounded-2xl lg:col-span-2 mt-4"
              />
              <div className="flex flex-col lg:col-span-2">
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
            <div className="mt-8">
              {error && (
                <div className="flex gap-3 items-center px-2 mb-5">
                  <FontAwesomeIcon
                    icon={faCircleExclamation}
                    size="sm"
                    className="text-red-600"
                  />
                  <p className="error">
                    Không gửi được email. Vui lòng thử lại
                  </p>
                </div>
              )}
              <div className="flex items-center gap-4">
                <Button
                  type="submit"
                  className="form-button"
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}>
                  <FontAwesomeIcon icon={faArrowRight} className="mr-3" />
                  Gửi
                </Button>
                {isSubmitting && (
                  <div className="pl-2">
                    <div className="custom-loader"></div>
                  </div>
                )}
              </div>
            </div>
          </Form>
        )}
      </Formik>
      <Dialog open={open}>
        <DialogContent
          className="py-6 px-4 phone-l:px-6 md:pt-10 md:px-10 mr-8 max-md:w-[90%] rounded-xl"
          title="hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-center flex-col gap-6">
              <FontAwesomeIcon
                icon={faCircleCheck}
                className="text-6xl phone-l:text-7xl md:text-8xl text-teal-500"
              />
              <p className="md:mb-3 text-3xl phone-l:text-4xl md:text-[2.65rem] text-zinc-700 font-semibold">
                Thành công
              </p>
            </DialogTitle>
            <DialogDescription className="text-base md:text-xl text-center pt-3 phone-l:px-2 md:px-6">
              Cảm ơn bạn đã gửi phản hồi tới cho{" "}
              <span className="text-blue-600 font-semibold">GDSC-HUST</span>.
              Chúng tôi sẽ phản hồi lại tới bạn sớm nhất có thể.
            </DialogDescription>
            <DialogDescription className="text-base md:text-xl text-center pt-2 md:px-4">
              Nếu bạn cần hỗ trợ thêm, vui lòng liên hệ với chúng tôi qua số{" "}
              <span className="text-blue-600 font-semibold">037 838 3131</span>{" "}
              hoặc email{" "}
              <span className="text-blue-600 font-semibold">
                dsc.hust.2020@gmail.com
              </span>
            </DialogDescription>
          </DialogHeader>
          <DialogClose asChild>
            <Button
              className="mt-2 md:mt-4 w-5/6 mx-auto p-6 md:p-7 rounded-full text-lg md:text-[1.35rem] bg-teal-600/80 hover:bg-teal-700"
              onClick={() => {
                setOpen(false);
              }}>
              Quay về trang
            </Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}
