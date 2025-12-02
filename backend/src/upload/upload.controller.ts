import {
  Controller,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
  BadRequestException,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import * as fs from 'fs';

// File filter to only allow images
const imageFileFilter = (req, file, callback) => {
  if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/)) {
    return callback(new BadRequestException('Only image files are allowed!'), false);
  }
  callback(null, true);
};

// Storage configuration for buses
const busStorage = diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = join(process.cwd(), '..', 'public', 'assets', 'buses');
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `bus-${uniqueSuffix}${extname(file.originalname)}`);
  },
});

// Storage configuration for companies
const companyStorage = diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = join(process.cwd(), '..', 'public', 'assets', 'companies');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `company-${uniqueSuffix}${extname(file.originalname)}`);
  },
});

// Storage configuration for users
const userStorage = diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = join(process.cwd(), '..', 'public', 'assets', 'users');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `user-${uniqueSuffix}${extname(file.originalname)}`);
  },
});

// Storage configuration for payments
const paymentStorage = diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = join(process.cwd(), '..', 'public', 'assets', 'payments');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `payment-${uniqueSuffix}${extname(file.originalname)}`);
  },
});

@Controller('upload')
export class UploadController {
  // Upload single bus image
  @Post('bus')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: busStorage,
      fileFilter: imageFileFilter,
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    }),
  )
  uploadBusImage(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    return {
      url: `/assets/buses/${file.filename}`,
      filename: file.filename,
    };
  }

  // Upload multiple bus images
  @Post('bus/multiple')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FilesInterceptor('files', 5, {
      // Max 5 images
      storage: busStorage,
      fileFilter: imageFileFilter,
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
    }),
  )
  uploadBusImages(@UploadedFiles() files: Express.Multer.File[]) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files uploaded');
    }
    return {
      urls: files.map((file) => `/assets/buses/${file.filename}`),
      filenames: files.map((file) => file.filename),
    };
  }

  // Upload company logo
  @Post('company')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: companyStorage,
      fileFilter: imageFileFilter,
      limits: { fileSize: 2 * 1024 * 1024 }, // 2MB limit for logos
    }),
  )
  uploadCompanyLogo(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    return {
      url: `/assets/companies/${file.filename}`,
      filename: file.filename,
    };
  }

  // Upload user avatar
  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: userStorage,
      fileFilter: imageFileFilter,
      limits: { fileSize: 2 * 1024 * 1024 }, // 2MB limit for avatars
    }),
  )
  uploadUserAvatar(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    return {
      url: `/assets/users/${file.filename}`,
      filename: file.filename,
    };
  }

  // Upload payment proof
  @Post('payment')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(
    FileInterceptor('file', {
      storage: paymentStorage,
      fileFilter: imageFileFilter,
      limits: { fileSize: 3 * 1024 * 1024 }, // 3MB limit for payment receipts
    }),
  )
  uploadPaymentProof(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }
    return {
      url: `/assets/payments/${file.filename}`,
      filename: file.filename,
    };
  }
}
