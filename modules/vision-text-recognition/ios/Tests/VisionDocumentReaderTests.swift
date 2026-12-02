import ExpoModulesCore
import Foundation
import Testing

@testable import VisionTextRecognition

private let ingredientLines = ["200 g farine", "3 oeufs", "50 cl lait"]
private let rotatedWord = "FARINE"

@Suite struct VisionDocumentReaderTests {
    @Test func acceptsFileSchemeUri() async throws {
        let url = try writePNG(renderTextImage(lines: ingredientLines))
        defer { try? FileManager.default.removeItem(at: url) }

        let result = try await VisionDocumentReader.read(uri: url.absoluteString)

        #expect(try !lineTexts(of: result).isEmpty)
    }

    @Test func recognizesEveryRenderedLineInReadingOrder() async throws {
        let url = try writePNG(renderTextImage(lines: ingredientLines))
        defer { try? FileManager.default.removeItem(at: url) }

        let result = try await VisionDocumentReader.read(uri: url.path)
        let transcript = try lineTexts(of: result).joined(separator: "\n").lowercased()
        let positions = ingredientLines.compactMap { transcript.range(of: $0)?.lowerBound }

        #expect(positions.count == ingredientLines.count)
        #expect(positions == positions.sorted())
    }

    @Test func returnsTextOnly() async throws {
        let url = try writePNG(renderTextImage(lines: ingredientLines))
        defer { try? FileManager.default.removeItem(at: url) }

        let result = try await VisionDocumentReader.read(uri: url.path)

        #expect(Set(result.keys) == ["paragraphs"])
        #expect(try paragraphs(of: result).allSatisfy { Set($0.keys) == ["text", "lines"] })
        #expect(try lines(of: result).allSatisfy { Set($0.keys) == ["text"] })
    }

    @Test(arguments: [StoredRotation.halfTurn, .quarterTurnCounterclockwise, .quarterTurnClockwise])
    func readsRotatedImageUprightFromExifOrientation(rotation: StoredRotation) async throws {
        let stored = try rotate(renderTextImage(lines: [rotatedWord], fontSize: 160), by: rotation)
        let url = try writePNG(stored, orientation: rotation.exifOrientation)
        defer { try? FileManager.default.removeItem(at: url) }

        let result = try await VisionDocumentReader.read(uri: url.path)

        #expect(try lineTexts(of: result).contains { $0.localizedCaseInsensitiveContains(rotatedWord) })
    }

    @Test func returnsNoParagraphsForBlankImage() async throws {
        let url = try writePNG(renderTextImage(lines: []))
        defer { try? FileManager.default.removeItem(at: url) }

        let result = try await VisionDocumentReader.read(uri: url.path)

        #expect(try paragraphs(of: result).isEmpty)
    }

    @Test func throwsUnreadableImageExceptionForMissingFile() async {
        let missingPath = FileManager.default.temporaryDirectory.appendingPathComponent("missing.png").path

        await #expect {
            try await VisionDocumentReader.read(uri: missingPath)
        } throws: { error in
            guard let exception = error as? UnreadableImageException else { return false }
            return exception.code == "ERR_UNREADABLE_IMAGE"
                && exception.reason == "Cannot read image at '\(missingPath)'"
        }
    }

    @Test func throwsUnreadableImageExceptionForNonImageFile() async throws {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("\(UUID().uuidString).png")
        try Data("not an image".utf8).write(to: url)
        defer { try? FileManager.default.removeItem(at: url) }

        await #expect(throws: UnreadableImageException.self) {
            try await VisionDocumentReader.read(uri: url.path)
        }
    }
}
