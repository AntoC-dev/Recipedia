import ExpoModulesCore
import Foundation
import ImageIO
import Vision

final class UnreadableImageException: GenericException<String>, @unchecked Sendable {
    override var code: String {
        "ERR_UNREADABLE_IMAGE"
    }

    override var reason: String {
        "Cannot read image at '\(param)'"
    }
}

final class RecognitionFailedException: GenericException<String>, @unchecked Sendable {
    override var code: String {
        "ERR_RECOGNITION_FAILED"
    }

    override var reason: String {
        "Text recognition failed: \(param)"
    }
}

/// Reads an image file with Vision's `RecognizeDocumentsRequest`.
///
/// Returns Vision's paragraphs with their lines, as text only and in Vision's reading order. The
/// EXIF orientation is handed to Vision, which reads the image upright. Failures are thrown as
/// coded exceptions that reach JavaScript unchanged.
enum VisionDocumentReader {
    static func read(uri: String) async throws -> sending [String: Any] {
        guard let source = CGImageSourceCreateWithURL(imageURL(from: uri) as CFURL, nil),
            let image = CGImageSourceCreateImageAtIndex(source, 0, nil)
        else {
            throw UnreadableImageException(uri)
        }
        let documents: [DocumentObservation]
        do {
            documents = try await makeRequest().perform(on: image, orientation: orientation(of: source))
        } catch {
            throw RecognitionFailedException(error.localizedDescription)
        }
        return ["paragraphs": documents.flatMap { $0.document.paragraphs }.map(paragraphDictionary)]
    }

    private static func makeRequest() -> RecognizeDocumentsRequest {
        var request = RecognizeDocumentsRequest()
        request.textRecognitionOptions.automaticallyDetectLanguage = false
        request.textRecognitionOptions.recognitionLanguages = [
            Locale.Language(identifier: "fr-FR"),
            Locale.Language(identifier: "en-US"),
        ]
        // Language correction only reshapes spacing and punctuation on recipe cards; raw reads keep quantities untouched.
        request.textRecognitionOptions.useLanguageCorrection = false
        // The default 1/32 drops recipe step numbers, which are small next to the step text.
        request.textRecognitionOptions.minimumTextHeightFraction = 0
        request.barcodeDetectionOptions.enabled = false
        return request
    }

    private static func paragraphDictionary(_ paragraph: DocumentObservation.Container.Text) -> [String: Any] {
        [
            "text": paragraph.transcript,
            "lines": paragraph.lines.map { ["text": $0.transcript] },
        ]
    }

    private static func imageURL(from uri: String) -> URL {
        if let url = URL(string: uri), url.scheme != nil {
            return url
        }
        return URL(fileURLWithPath: uri)
    }

    private static func orientation(of source: CGImageSource) -> CGImagePropertyOrientation {
        let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any]
        let exifOrientation = (properties?[kCGImagePropertyOrientation] as? NSNumber)?.uint32Value
        return exifOrientation.flatMap(CGImagePropertyOrientation.init(rawValue:)) ?? .up
    }
}
