import { auth } from "@/auth";
import prisma from "@/src/lib/prisma";
import { writeFile } from "fs/promises";
import { unlink } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";
import path from "path";

export const GET = async (req: NextRequest) => {
  try {
    const url = new URL(req.url);
    const id = Number(url.pathname.split("/").pop());
    const productId = await prisma.product.findUnique({
      where: {
        id,
      },
    });
    return NextResponse.json(productId, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
};

export const DELETE = async (req: NextRequest) => {
  try {
    const url = new URL(req.url);
    const id = Number(url.pathname.split("/").pop());
    const productId = await prisma.product.findUnique({
      where: { id },
    });
    if (!productId) {
      const errMsg = `Product Not Found !`;
      return NextResponse.json({ errMsg }, { status: 404 });
    }
    if (productId.img) {
      const oldPath = path.join(process.cwd(), "public", productId.img);
      await unlink(oldPath).catch(() => {});
    }
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      return NextResponse.json(
        { errMsg: `You're not Admin !` },
        { status: 403 },
      );
    }
    await prisma.product.delete({
      where: {
        id,
      },
    });
    return NextResponse.json(
      { msg: `Product - ${productId?.name} has been deleted ` },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
};

export const PUT = async (req: NextRequest) => {
  try {
    const url = new URL(req.url);
    const id = Number(url.pathname.split("/").pop());
    const body = await req.formData();
    const name = String(body.get("name"));
    const price = Number(body.get("price"));
    const imgFile = body.get("img");
    const removeImg = String(body.get("removeImg")) === "true";
    const desc = String(body.get("desc"));
    // validation name, price, img
    const errors: Record<string, string> = {};
    if (!name) errors.name = "Product Must Be Required !";
    if (price === 0 || !price || isNaN(price))
      errors.price = "Product Price Must Be Required and Number !";
    if (imgFile instanceof File) {
      if (!imgFile.type.startsWith("image/")) {
        errors.img = "Product Image Be Image !";
      }
      const mb = 1024 * 1024;
      if (imgFile.size >= 2 * mb) {
        errors.img = "Product Image Must Be Less than 2 MB !";
      }
    }
    const product = await prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      errors.msg = "Product Not Found !";
    }
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      errors.role = "You're not Admin !";
    }
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 422 });
    }
    // process image
    const oldImg = product?.img;
    let imgUrl = oldImg || "";
    // updating images
    if (imgFile instanceof File) {
      // delete old image
      if (oldImg) {
        console.log("good");
        const oldPath = path.join(process.cwd(), "public", oldImg);
        await unlink(oldPath).catch(() => {});
      }
      // store new image
      const bytes = await imgFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const safeName = imgFile.name.replace(/[^a-zA-Z0-9.]/g, "-");
      const fileName = Date.now() + "-" + safeName;
      const uploadPath = path.join(process.cwd(), "public/uploads", fileName);
      await writeFile(uploadPath, buffer);
      imgUrl = `/uploads/${fileName}`;
    }
    // only removeImg
    if (removeImg && !imgFile) {
      if (oldImg) {
        const oldPath = path.join(process.cwd(), "public", oldImg);
        await unlink(oldPath).catch(() => {});
        imgUrl = "";
      }
    }
    // execution
    await prisma.product.update({
      where: {
        id,
      },
      data: {
        name,
        price,
        img: imgUrl,
        desc,
      },
    });
    return NextResponse.json(
      { msg: `Product - ${name} has been updated ` },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
};
