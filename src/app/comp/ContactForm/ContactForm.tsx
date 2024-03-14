"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import "./ContactForm.scss";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function ContactForm() {
  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        message: "",
      }}
      validationSchema={Yup.object({
        name: Yup.string().required("Họ tên không được để trống"),
        email: Yup.string()
          .email("Email không hợp lệ")
          .required("Email không được để trống"),
        message: Yup.string().required("Nội dung không được để trống").min(12),
      })}
      onSubmit={() => {}}>
      <Form className="mt-8" autoComplete="off">
        <section className="grid grid-cols-2 gap-x-4">
          <Field
            type="text"
            name="name"
            placeholder="Họ tên"
            className="field"
          />
          <Field
            type="email"
            name="email"
            placeholder="Email"
            className="field"
          />
          <Field
            type="text"
            name="header"
            placeholder="Tiêu đề"
            className="field rounded-2xl col-span-2 mt-4"
          />
          <Field
            type="text"
            name="message"
            as="textarea"
            className="content-field"
            placeholder="Bạn muốn nhắn gửi gì tới GDSC-HUST?"
          />
        </section>
        <Button type="submit" className="form-button">
          <FontAwesomeIcon icon={faArrowRight} className="mr-3" />
          Gửi
        </Button>
      </Form>
    </Formik>
  );
}
