export interface CustomMetadata {
	"Aspect Ratio": AspectRatio;
	Caption: string;
}

export enum AspectRatio {
	Landscape = "Landscape",
	Portrait = "Portrait",
	Square = "Square",
}

export interface EmbeddedMetadata {
	Make: string;
	Model: string;
	ModifyDate: string;
	FNumber: number;
	ISO: number;
	ApertureValue: number;
	ExposureCompensation?: number;
	MeteringMode: string;
	Flash: string;
	WhiteBalance: string;
	ExifVersion: string;
	XResolution: number;
	YResolution: number;
	ResolutionUnit: string;
	DateTimeOriginal: Date;
	ColorSpace: string;
	ApplicationRecordVersion: number;
	DateCreated: Date;
	DateTimeCreated: Date;
}

export enum FileType {
	Image = "image",
}

export enum MIME {
	ImageJPEG = "image/jpeg",
}

export enum Type {
	File = "file",
}

export interface VersionInfo {
	id: string;
	name: Name;
}

export enum Name {
	Version1 = "Version 1",
}

export interface CustomMetadata {
	"Aspect Ratio": AspectRatio;
	Caption: string;
}

export interface EmbeddedMetadata {
	Make: string;
	Model: string;
	ModifyDate: string;
	FNumber: number;
	ISO: number;
	ApertureValue: number;
	ExposureCompensation?: number;
	MeteringMode: string;
	Flash: string;
	WhiteBalance: string;
	ExifVersion: string;
	XResolution: number;
	YResolution: number;
	ResolutionUnit: string;
	DateTimeOriginal: Date;
	ColorSpace: string;
	ApplicationRecordVersion: number;
	DateCreated: Date;
	DateTimeCreated: Date;
}

export interface VersionInfo {
	id: string;
	name: Name;
}
