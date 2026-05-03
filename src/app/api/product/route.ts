import { NextRequest, NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { writeFile } from "fs/promises";
import path from "path";
import { auth } from "@/auth";

export const GET = async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;
    const search = searchParams.get("search") || "";
    const skip = (page - 1) * limit;
    const products = await prisma.product.findMany({
      where: {
        name: {
          contains: search,
          mode: "insensitive",
        },
      },
      skip,
      take: limit,
      // orderBy: {
      //   createdAt: "desc",
      // },
    });
    const total = await prisma.product.count({
      where: {
        name: { contains: search, mode: "insensitive" },
      },
    });
    const noStart = (page - 1) * limit + 1;
    const noEnd = Math.min(page * limit, total);
    return NextResponse.json(
      {
        products,
        paginations: {
          total,
          totalPages: Math.ceil(total / limit),
          noStart,
          noEnd,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
};

export const POST = async (req: NextRequest) => {
  try {
    // get value
    const body = await req.formData();
    const name = String(body.get("name")).trim();
    const price = Number(body.get("price"));
    const desc = String(body.get("desc"));
    const imgFile = body.get("img");
    // validation name, price, image, role
    const errors: Record<string, string> = {};
    if (!name) errors.name = "Product Must Be Required !";
    if (price === 0 || !price || isNaN(price))
      errors.price = "Product Price Must Be Required and Number !";
    if (imgFile instanceof File) {
      if (!imgFile.type.startsWith("image/")) {
        errors.img = "Product Image Must Be Image !";
      }
      const mb = 1024 * 1024;
      if (imgFile.size >= 2 * mb) {
        errors.img = "Product Image Must Be Less than 2 MB !";
      }
    }
    const session = await auth();
    if (session?.user?.role !== "ADMIN") {
      errors.role = "You're not Admin !";
    }
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ errors }, { status: 422 });
    }
    // image
    let imgUrl = "";
    if (imgFile instanceof File) {
      const bytes = await imgFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const safeName = imgFile.name.replace(/[^a-zA-Z0-9.]/g, "-");
      const fileName = Date.now() + "-" + safeName;
      const uploadPath = path.join(process.cwd(), "public/uploads", fileName);
      imgUrl = `/uploads/${fileName}`;
      await writeFile(uploadPath, buffer);
    }
    // execution
    await prisma.product.create({
      data: {
        name,
        price,
        img: imgUrl,
        desc,
      },
    });
    return NextResponse.json(
      { msg: `Product - ${name} has been created !` },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
};
